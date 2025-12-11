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
];

function App() {
  return (
    <>
      <TodoCounter total={27} completed={16} />
      <TodoSearch />
      <TodoList>
        {defaultTodos.map((todo) => (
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
