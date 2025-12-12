import { useEffect, useState } from "react";

//Custom Hook
function useLocalStorage(itemName, initialValue) {
  const [item, setItem] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      try {
        const localStorageItem = localStorage.getItem(itemName);
        let parsedItem;

        if (!localStorageItem) {
          localStorage.setItem(itemName, JSON.stringify(initialValue));
          parsedItem = initialValue;
        } else {
          parsedItem = JSON.parse(localStorageItem);
          setItem(parsedItem);
        }

        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError(true);
      }
    }, 2000);
  }, [itemName, initialValue]);

  //funcion que actualiza el estado y el localstorage
  const saveItem = (newItem) => {
    localStorage.setItem(itemName, JSON.stringify(newItem));
    setItem(newItem);
  };
  // console.log(item);
  return {
    item,
    saveItem,
    loading,
    error,
  };
}

export { useLocalStorage };

// const defaultTodos = [
//   { texto: "Cupidatat voluptate sunim nostrud veniam non.", completed: true },
//   { texto: "Ex irure et nostrud dolore eat mollit magna.", completed: false },
//   { texto: "Tempor consectetur dol Lorem.", completed: true },
//   { texto: "Id est id in excepteur anim adipisicing.", completed: false },
//   { texto: "Labore consectetur culpa quis occaecat.", completed: false },
//   { texto: "LALALALA.", completed: true },
// ];
// localStorage.setItem('TODOS_V1',JSON.stringify(defaultTodos));
//localStorage.removeItem('TODOS_V1');
