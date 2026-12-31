import React from "react";

const Nav = ({ setToggle, toggle }) => {
  return (
    <div className="flex justify-center">
      <div className="w-[95%] mx-auto h-20 rounded-2xl bg-gray-900 flex items-center justify-between p-3 sm:p-5">
        <img
          className="h-10 sm:h-15 rounded-full"
          src="https://i.etsystatic.com/31548528/r/il/ffde13/5804742914/il_fullxfull.5804742914_ap2d.jpg"
          alt=""
        />
        <div className="flex justify-center gap-2 sm:gap-8 md:w-1/2 md:gap-16 lg:gap-30 text-sm sm:text-base text-white">
          <h1 className="font-semibold">home</h1>
          <h1 className="font-semibold">about</h1>
          <h1 className="font-semibold">contact</h1>
        </div>
        <button
          onClick={() => setToggle((prev) => (prev = !prev))}
          className="bg-blue-600 px-2 sm:px-3 py-2 rounded text-white text-sm sm:text-base whitespace-nowrap"
        >
          {toggle ? "Register" : "Back to card"}
        </button>
      </div>
    </div>
  );
};

export default Nav;
