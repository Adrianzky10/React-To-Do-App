import React, { forwardRef } from "react";

const InputSearch = forwardRef(({ onChange, placeholder, handleSave }, ref) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSave();
      }}
    >
      <div className="flex items-center bg-slate-700 min-h-12 pl-5 rounded-full">
        <input
          ref={ref}
          onChange={onChange}
          type="text"
          placeholder={placeholder}
          className="placeholder:text-slate-400 text-md flex-1 outline-none border-none"
        />
        <button
          type="submit"
          className="bg-slate-800 mr-1 w-10 aspect-square rounded-full cursor-pointer"
        >
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
    </form>
  );
});

export default InputSearch;
