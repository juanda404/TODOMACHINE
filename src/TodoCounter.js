import "./TodoCounter.css";

function TodoCounter({ total, completed }) {
  let message;

  if (total === 0) {
    message = "You don't have any TODOs yet";
  } else if (total === completed) {
    message = "🎉 Congratulations! You have finished all TODOs";
  } else {
    message = (
      <>
        You have <span>{completed}</span> of <span>{total}</span> TODOs
      </>
    );
  }

  return <h1 className="TodoCounter">{message}</h1>;
}

export { TodoCounter };
