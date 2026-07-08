import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../Redux/Features/SearchSlice";

function SearchBar() {
  const [text, settext] = useState("");
  const Dispatch = useDispatch();
  

  const submitHandler = (e) => {
    e.preventDefault();
    Dispatch(setQuery(text))
    settext("");
  };

  return (
    <>
      <div className="text-white w-full bg-sky-600 ">
        <form
          className="flex justify-center p-5 gap-4"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <input
            value={text}
            onChange={(e) => {
              settext(e.target.value);
            }}
            required
            type="text"
            placeholder="Search"
            className="border-2 p-3 w-2xl rounded-2xl"
          />
          <button className="border-2 active:scale-90 p-3 rounded-2xl">
            Search
          </button>
        </form>
      </div>
    </>
  );
}

export default SearchBar;
