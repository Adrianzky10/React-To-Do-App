import React from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";

const TodoMain = ({
  inputRef,
  handleAdd,
  handleDelete,
  handleClear,
  handleToggle,
  todoList,
}) => {
  return (
    <main>
      <TodoInput inputRef={inputRef} handleAdd={handleAdd} />
      {todoList.length > 0 && (
        <div className=" text-right mt-8 mb-4">
          <button
            onClick={handleClear}
            className="bg-cyan-500 px-2 rounded-full shadow-lg shadow-cyan-500/50 cursor-pointer text-md"
          >
            Clear
          </button>
        </div>
      )}
      {todoList.map((item, index) => (
        <TodoItem
          key={index}
          id={item.id}
          isComplete={item.isComplete}
          handleDelete={handleDelete}
          handleToggle={handleToggle}
        >
          {item.text}
        </TodoItem>
      ))}
    </main>
  );
};

export default TodoMain;
