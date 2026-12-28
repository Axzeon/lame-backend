import React, { useState } from "react";

const Login = ({ setToggle }) => {
  const [users, setUsers] = useState({ name: "", email: "", password: "" });
  console.log("hello");
  const changehandle = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
  };
  const submithandler = (e) => {
    e.preventDefault();
    console.log(users);
  };
  return (
    <div className="h-full flex justify-center  items-center ">
      <div className=" border border-white rounded-md h-fit p-5">
        <h1 className="text-2xl text-white pb-5">Login</h1>
        <form action="" className="flex flex-col w-80 gap-3">
          {/* <input
            onChange={changehandle}
            name="name"
            type="text"
            placeholder="Name"
            className="border  text-white placeholder-amber-50 border-gray-400 rounded-md p-2"
          /> */}
          <input
            onChange={changehandle}
            name="email"
            type="text"
            placeholder="Email"
            className=" border text-white placeholder-amber-50 border-gray-400 rounded-md  p-2"
          />
          <input
            onChange={changehandle}
            name="password"
            type="password"
            placeholder="Password"
            className="b-2 border text-white placeholder-amber-50 border-gray-400 rounded-md p-2"
          />
          <button
            onSubmit={submithandler}
            className=" border border-b-white text-white bg-blue-600 p-2 rounded-md"
          >
            Submit
          </button>
          <p className=" text-white">
            Don't have an account?
            <span
              onClick={() => setToggle((prev) => (prev = !prev))}
              className="text-blue-600 cursor-pointer"
            >
              {" "}
              Register here{" "}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
