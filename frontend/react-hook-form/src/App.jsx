import React, { useState } from "react";
import Nav from "./components/Nav.jsx";
import Card from "./components/Card.jsx";
import Register from "./components/Register.jsx";

const App = () => {
  const [user, setUser] = useState([]);
  const [toggle, setToggle] = useState(false);

  return (
    <div>
      <div className="min-h-screen bg-black flex flex-col gap-4 ">
        <Nav setToggle={setToggle} toggle={toggle} />
        <div className="flex flex-1 flex-wrap justify-center content-start gap-4 px-4 pb-4">
          {toggle ? (
            user.map((val) => <Card user={val} />)
          ) : (
            <Register setUser={setUser} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
