import React, { useEffect, useRef, useState } from "react";
import TodoCard from "../components/Layouts/TodoCard";

const Todo = () => {
  const [todoList, setTodoList] = useState(
    JSON.parse(localStorage.getItem("todos")) || [],
  );
  const inputRef = useRef();
  const handleAdd = () => {
    const inputValue = inputRef.current.value.trim();
    if (!inputValue) return null;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      isComplete: false,
    };
    setTodoList((prev) => {
      return [...prev, newTodo];
    });
    inputRef.current.value = "";
  };

  const handleDelete = (id) => {
    setTodoList((prvTodos) => {
      return prvTodos.filter((todo) => todo.id !== id);
    });
  };

  const handleClear = () => {
    setTodoList([]);
  };

  const handleToggle = (id) => {
    setTodoList((todos) => {
      return todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isComplete: !todo.isComplete };
        }
        return todo;
      });
    });
  };
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);
  return (
    <div className="bg-slate-900 min-h-screen text-white flex items-center justify-center">
      <TodoCard
        todoList={todoList}
        inputRef={inputRef}
        handleAdd={handleAdd}
        handleDelete={handleDelete}
        handleClear={handleClear}
        handleToggle={handleToggle}
      />
    </div>
  );
};

export default Todo;
