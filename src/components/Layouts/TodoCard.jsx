import React from "react";
import TodoHeader from "../Fragments/TodoHeader";
import TodoMain from "../Fragments/TodoMain";

const TodoCard = ({
  inputRef,
  handleAdd,
  handleDelete,
  handleClear,
  handleToggle,
  todoList,
}) => {
  return (
    <section className="bg-slate-800 w-full max-w-md min-h-137.5 rounded-2xl p-8 border-2 border-slate-700">
      <TodoHeader />
      <TodoMain
        inputRef={inputRef}
        handleAdd={handleAdd}
        handleDelete={handleDelete}
        handleClear={handleClear}
        handleToggle={handleToggle}
        todoList={todoList}
      />
    </section>
  );
};

export default TodoCard;
