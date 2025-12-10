function TodoItem(props) {
  return (
    <li>
      <span>V{props.completed}</span>
      <p>{props.texto}</p>
      <span>X</span>
    </li>
  );
}

export { TodoItem };
