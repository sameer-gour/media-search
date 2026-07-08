import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../Redux/Features/SearchSlice";

function Tabs() {
  const dispatch = useDispatch();

  const tab = ["Photo", "Video", "Gifs"];

  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex justify-center gap-4 p-4">
      {tab.map((elem, idx) => (
        <button
          key={idx}
          onClick={() => dispatch(setActiveTab(elem))}
          className={`px-6 py-2 rounded-full font-semibold uppercase transition-all duration-300 shadow-md ${
            activeTab === elem
              ? "bg-sky-500 text-white"
              : "bg-gray-700 text-gray-300 hover:bg-gray-600"
          }`}
        >
          {elem}
        </button>
      ))}
    </div>
  );
}

export default Tabs;