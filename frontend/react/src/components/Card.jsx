import React from "react";

const Card = ({ data, ondelete }) => {
  return (
    <div className="  border-5 border-black rounded-xl p-2 flex flex-col content-center bg-blue-50  ">
      <div className="  w-60  ">
        <img className=" h-70 " src={data.image} alt="" />
      </div>
      <div>
        <h1 className="font-semibold">{data.title.substring(0, 10)}</h1>
        <h2 className="text-green-700 font-bold">{data.price}</h2>
        <p>{data.description.substring(0, 15)}</p>
        <h2>{data.category}</h2>
        <button
          onClick={() => ondelete(data.id)}
          className=" p-2 bg-red-400 font-bold"
        >
          delete
        </button>
      </div>
    </div>
  );
};

export default Card;
