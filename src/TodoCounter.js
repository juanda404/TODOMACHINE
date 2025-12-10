function TodoCounter({ total, completed }) {
  return (
    <h1>
      You have {completed} of {total} To does
    </h1>
  );
}

export { TodoCounter };
