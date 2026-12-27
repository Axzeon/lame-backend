import React from "react";

const Card = ({ data }) => {
  return (
    <div className="h-100 w-70 border-2 py-2 flex flex-col content-center bg-blue-200  ">
      <div className="">
        <img
          className=" h-70 w-70 object-contain"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBdZ87fK7XJ_iRWKzDWYLBuOXbq5EKdl3uM6CFtQJIwuuDwK7SYOp0SK8&s=10"
          alt=""
        />
      </div>
      <h1>title</h1>
      <h2>price</h2>
      <p>description</p>
      <h2>category</h2>
      <button onClick={() => console.log(data)} className="  bg-red-400">
        delete
      </button>
    </div>
  );
};

export default Card;
