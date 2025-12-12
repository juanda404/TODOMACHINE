import { TodoContext } from "../TodoContext";
import "./TodoCounter.css";
import { useContext } from "react";

function TodoCounter() {
  const { completedTodos, totalTodos } = useContext(TodoContext);

  let message;

  if (totalTodos === 0) {
    message = "You don't have any TODOs yet";
  } else if (totalTodos === completedTodos) {
    message = "🎉 Congratulations! You have finished all TODOs";
  } else {
    message = (
      <>
        You have <span>{completedTodos}</span> of <span>{totalTodos}</span>{" "}
        TODOs
      </>
    );
  }

  return <h1 className="TodoCounter">{message}</h1>;
}

export { TodoCounter };
