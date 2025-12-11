import "./TodoCounter.css";

function TodoCounter({ total, completed }) {
  let message;
  if (total === completed) {
    message = "🎊 Well done! You've finished everything!";
  } else {
    message = (
      <>
        "You have <span>{completed}</span> of <span>{total}</span> To does"
      </>
    );
  }

  return <h1 className="TodoCounter">{message}</h1>;
}

export { TodoCounter };
