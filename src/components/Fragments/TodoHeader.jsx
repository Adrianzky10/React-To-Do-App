import React from "react";

const TodoHeader = () => {
  return (
    <header className="flex items-center gap-3">
      <div className="w-15 bg-cyan-500 shadow-lg shadow-cyan-500/50 flex items-center justify-center aspect-square rounded-full">
        <i className="fa-solid fa-clipboard-list text-3xl"></i>
      </div>
      <h1 className="text-3xl font-medium">To-Do-List</h1>
    </header>
  );
};

export default TodoHeader;
