import "./TodoSearch.css";

function TodoSearch() {
  return (
    <input
      placeholder="clean the house"
      className="TodoSearch"
      onChange={(event) => {
        console.log(event);
        console.log(event.target.value);
      }}
    />
  );
}

export { TodoSearch };
