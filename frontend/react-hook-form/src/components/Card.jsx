import React from "react";

const Card = ({ user }) => {
  return (
    <div className="w-full max-w-72 sm:w-64">
      <div className="bg-gray-400 h-70 rounded-2xl overflow-hidden">
        <div className="h-[66%] flex justify-center p-3">
          <img
            className="h-full aspect-square rounded-full object-cover object-[50%_30%] shadow-black shadow-2xl"
            src={user.image}
            alt=""
          />
        </div>
        <h1 className="px-3 font-semibold truncate">{user.name}</h1>
        <h1 className="px-3 font-semibold truncate">{user.email}</h1>
        <h1 className="px-3 font-semibold truncate">{user.contact}</h1>
      </div>
    </div>
  );
};

export default Card;
