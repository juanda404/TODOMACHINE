import "./TodoForm.css";
function TodoForm() {
  return (
    <form>
      <label>Write the new Todo</label>
      <textarea placeholder="information here" />
      <div>
        <button className="TodoForm-button--cancel">Cancel</button>
        <button className="TodoForm-button--add">Add</button>
      </div>
    </form>
  );
}

export { TodoForm };
