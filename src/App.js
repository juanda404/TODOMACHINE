import { useState } from "react";
import "./App.css";
import { TodoCounter } from "./TodoCounter";
import { TodoSearch } from "./TodoSearch";
import { TodoList } from "./TodoList";
import { TodoItem } from "./TodoItem";
import { CreateTodoButton } from "./CreateTodoButton";

// const defaultTodos = [
//   { texto: "Cupidatat voluptate sunim nostrud veniam non.", completed: true },
//   { texto: "Ex irure et nostrud dolore eat mollit magna.", completed: false },
//   { texto: "Tempor consectetur dol Lorem.", completed: true },
//   { texto: "Id est id in excepteur anim adipisicing.", completed: false },
//   { texto: "Labore consectetur culpa quis occaecat.", completed: false },
//   { texto: "LALALALA.", completed: true },
// ];
// localStorage.setItem('TODOS_V1',JSON.stringify(defaultTodos));
//localStorage.removeItem('TODOS_V1');

//Custom Hook
function useLocalStorage(itemName, initialValue) {
  const localStorageItem = localStorage.getItem(itemName);
  let parsedItem;
  if (!localStorageItem) {
    localStorage.setItem(itemName, JSON.stringify(initialValue));
    parsedItem = initialValue;
  } else {
    parsedItem = JSON.parse(localStorageItem);
  }

  const [item, setItem] = useState(parsedItem);
  //funcion que actualiza el estado y el localstorage
  const saveItem = (newItem) => {
    localStorage.setItem(itemName, JSON.stringify(newItem));
    setItem(newItem);
  };
  return [item, saveItem];
}

function App() {
  const [todos, saveTodos] = useLocalStorage("TODOS_V1", []);
  const [searchValue, setSearchValue] = useState("");
  //Estados derivados a partir de estados
  const completedTodos = todos.filter((todo) => !!todo.completed).length; //Doble !! combierte en boleano
  const totalTodos = todos.length;
  const searchedTodos = todos.filter((todo) => {
    const todoTexto = todo.texto.toLowerCase();
    const searchTexto = searchValue.toLocaleLowerCase();
    return todoTexto.includes(searchTexto);
  });

  //funcion actualizadora del estado completo
  const completeTodo = (texto) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex((todo) => todo.texto === texto);
    newTodos[todoIndex].completed = true;
    saveTodos(newTodos);
  };

  const deleteTodo = (texto) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex((todo) => todo.texto === texto);
    newTodos.splice(todoIndex, 1); //metodo splice el indice donde cortar y que posicion quitar
    saveTodos(newTodos);
  };

  return (
    <>
      <TodoCounter total={totalTodos} completed={completedTodos} />
      <TodoSearch searchValue={searchValue} setSearchValue={setSearchValue} />
      <TodoList>
        {searchedTodos.map((todo) => (
          <TodoItem
            key={todo.texto}
            texto={todo.texto}
            completed={todo.completed}
            onCompleted={() => completeTodo(todo.texto)}
            onDelete={() => deleteTodo(todo.texto)}
          />
        ))}
      </TodoList>
      <CreateTodoButton />
    </>
  );
}

export default App;
