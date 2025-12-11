import "./TodoCounter.css";

function TodoCounter({ total, completed }) {
  let message;
  if (total === completed) {
    message = "Congratulation you have finished all todos";
  }
  // if (total > 0 && completed === 0) {
  //   message = "You haven't Todo yet";
  // }
  else {
    message = (
      <>
        You have <span>{completed}</span> of <span>{total}</span> To does
      </>
    );
  }

  return <h1 className="TodoCounter">{message}</h1>;
}

export { TodoCounter };
