import React from "react";

const TodoInput = ({ inputRef, handleAdd }) => {
  return (
    <div className="mt-8 mb- flex items-center bg-slate-700 rounded-full h-12 overflow-hidden inset-shadow-sm inset-shadow-slate-900">
      <input
        ref={inputRef}
        type="text"
        name="todoInput"
        id="todoInput"
        placeholder="Add your todo"
        className=" min-w-0 flex-1 px-4 bg-transparent outline-none border-none placeholder:text-slate-500 text-slate-300"
      />
      <button
        onClick={handleAdd}
        className="flex items-center gap-2 bg-cyan-500 shadow-lg shadow-cyan-500/50 rounded-full h-full px-5 cursor-pointer"
      >
        <span className="font-medium">Add</span>
        <i className="fa-solid fa-circle-plus"></i>
      </button>
    </div>
  );
};

export default TodoInput;
