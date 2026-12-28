import React, { useState } from "react";

const Register = ({ setToggle, setData }) => {
  const [users, setUsers] = useState({ name: "", email: "", password: "" });
  const changehandle = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
  };
  const submithandler = (e) => {
    e.preventDefault();
    setData((prev) => [...prev, users]);
    setUsers({ name: "", email: "", password: "" });
  };
  return (
    <div className="h-full flex justify-center  items-center ">
      <div className=" border border-white rounded-md h-fit p-5">
        <h1 className="text-2xl text-white pb-5">Register</h1>
        <form
          onSubmit={submithandler}
          action=""
          className="flex flex-col w-80 gap-3"
        >
          <input
            required
            onChange={changehandle}
            name="name"
            value={users.name}
            type="text"
            placeholder="Name"
            className="border  text-white placeholder-amber-50 border-gray-400 rounded-md p-2"
          />
          <input
            required
            onChange={changehandle}
            value={users.email}
            name="email"
            type="text"
            placeholder="Email"
            className=" border text-white placeholder-amber-50 border-gray-400 rounded-md  p-2"
          />
          <input
            required
            onChange={changehandle}
            value={users.password}
            name="password"
            type="password"
            placeholder="Password"
            className="b-2 border text-white placeholder-amber-50 border-gray-400 rounded-md p-2"
          />
          <button className=" border border-b-white text-white bg-blue-600 p-2 rounded-md">
            Submit
          </button>
          <p className=" text-white">
            Don't have an account?
            <span
              onClick={() => setToggle((prev) => (prev = !prev))}
              className="text-blue-600 cursor-pointer"
            >
              {" "}
              Login here{" "}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
