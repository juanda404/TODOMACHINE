import "./TodoCounter.css";

function TodoCounter({ total, completed }) {
  return (
    <h1 className="TodoCounter">
      You have <span>{completed}</span> of <span>{total}</span> To does
    </h1>
  );
}

export { TodoCounter };
