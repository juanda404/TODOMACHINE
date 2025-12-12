import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { AppUI } from "./AppUI";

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

function App() {
  const {
    item: todos,
    saveItem: saveTodos,
    loading,
    error,
  } = useLocalStorage("TODOS_V1", []);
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
    <AppUI
      loading={loading}
      error={error}
      completedTodos={completedTodos}
      totalTodos={totalTodos}
      searchValue={searchValue}
      setSearchValue={setSearchValue}
      searchedTodos={searchedTodos}
      completeTodo={completeTodo}
      deleteTodo={deleteTodo}
    />
  );
}

export default App;
