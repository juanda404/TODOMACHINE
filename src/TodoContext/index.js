import { createContext, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

const TodoContext = createContext();

function TodoProvider({ children }) {
  const {
    item: todos,
    saveItem: saveTodos,
    loading,
    error,
  } = useLocalStorage("TODOS_V1", []);
  const [searchValue, setSearchValue] = useState("");
  const [openModal, setOpenModal] = useState(false);
  //Estados derivados a partir de estados
  const completedTodos = todos.filter((todo) => !!todo.completed).length; //Doble !! combierte en boleano
  const totalTodos = todos.length;

  const searchedTodos = todos.filter((todo) => {
    const todoTexto = todo.texto.toLowerCase();
    const searchTexto = searchValue.toLocaleLowerCase();
    return todoTexto.includes(searchTexto);
  });

  //funcion actualizadora del estado completo
  const addTodo = (texto) => {
    const newTodos = [...todos];
    newTodos.push({
      texto,
      completed: false,
    });
    saveTodos(newTodos);
  };

  const completeTodo = (texto) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex((todo) => todo.texto === texto);
    newTodos[todoIndex].completed = true;
    saveTodos(newTodos);
  };

  const deleteTodo = (texto) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex((todo) => todo.texto === texto);
    newTodos.splice(todoIndex, 1); //metodo splice el indice donde cortar y que posicion quitar
    saveTodos(newTodos);
  };

  return (
    <TodoContext.Provider
      value={{
        loading,
        error,
        completedTodos,
        totalTodos,
        searchValue,
        setSearchValue,
        searchedTodos,
        completeTodo,
        deleteTodo,
        openModal,
        setOpenModal,
        addTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export { TodoContext, TodoProvider };
