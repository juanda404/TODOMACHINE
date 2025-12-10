import "./App.css";

function App() {
  return (
    <div>
      <TodoItem />
      <TodoItem />
      <TodoItem />
    </div>
  );
}

function TodoItem() {
  return (
    <li>
      <span>V</span>
      <p>
        Veniam minim quis esse laboris culpa irure veniam elit sint dolore
        cupidatat.
      </p>
      <span></span>
    </li>
  );
}

export default App;
