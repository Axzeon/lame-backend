import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Card from "./components/Card";

const App = () => {
  const [data, setData] = useState([]);
  const [toggle, setToggle] = useState(false);

  return (
    <div className="min-h-screen bg-black flex flex-col gap-4">
      <div className="m-4">
        {" "}
        {toggle ? (
          <Login setToggle={setToggle} setData={setData} />
        ) : (
          <Register setToggle={setToggle} setData={setData} />
        )}
      </div>
      <div className="min-h-screen flex gap-3.5 flex-wrap">
        {data.map((val, index) => (
          <Card key={index} userData={val} />
        ))}
      </div>
    </div>
  );
};

export default App;
