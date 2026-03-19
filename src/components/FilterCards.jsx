import { useState } from "react";

const FilterCards = ({ onChange, inputText }) => {
  return (
    <div className="search flex justify-center my-4 ">
      <input
        type="text"
        className="border-2  border-black rounded placeholder:text-2xl px-4 py-4 w-1/2  "
        placeholder="Search product..."
        value={inputText}
        onChange={onChange}
      />
    </div>
  );
};

export default FilterCards;
