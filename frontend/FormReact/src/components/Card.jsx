import React from "react";

const Card = ({ userData }) => {
  console.log(userData);
  return (
    <div className="h-70 p-1 w-50 border-gray-300 rounded flex flex-col gap-2 bg-blue-100">
      <img
        className=" w-50 "
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS-cWunNPpQLtjKdslyNaqoiQA7yvI7NdfSrcDpGH9oA&s"
        alt=""
      />
      <h1 className="font-bold">{userData.name}</h1>
      <h1>{userData.email}</h1>
    </div>
  );
};

export default Card;
