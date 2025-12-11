import { useState } from "react";
import "./App.css";
import { TodoCounter } from "./TodoCounter";
import { TodoSearch } from "./TodoSearch";
import { TodoList } from "./TodoList";
import { TodoItem } from "./TodoItem";
import { CreateTodoButton } from "./CreateTodoButton";

const defaultTodos = [
  { texto: "Cupidatat voluptate sunim nostrud veniam non.", completed: true },
  { texto: "Ex irure et nostrud dolore eat mollit magna.", completed: false },
  { texto: "Tempor consectetur dol Lorem.", completed: true },
  { texto: "Id est id in excepteur anim adipisicing.", completed: false },
  { texto: "Labore consectetur culpa quis occaecat.", completed: false },
  { texto: "LALALALA.", completed: true },
];

function App() {
  const [todos, setTodos] = useState(defaultTodos);
  const [searchValue, setSearchValue] = useState("");
  //Estados derivados a partir de estados
  const completedTodos = todos.filter((todo) => !!todo.completed).length; //Doble !! combierte en boleano
  const totalTodos = todos.length;
  const searchedTodos = todos.filter((todo) => {
    const todoTexto = todo.texto.toLowerCase();
    const searchTexto = searchValue.toLocaleLowerCase();
    return todoTexto.includes(searchTexto);
  });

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
          />
        ))}
      </TodoList>
      <CreateTodoButton />
    </>
  );
}

export default App;
