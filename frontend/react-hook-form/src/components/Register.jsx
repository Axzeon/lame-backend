import React, { useState } from "react";
import { useForm } from "react-hook-form";

const Register = ({ setUser }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onsubmit = (data) => {
    setUser((prev) => [...prev, data]);
    reset();
    console.log(data);
  };

  return (
    <div className="flex-1 flex justify-center items-center">
      <div className="w-full max-w-90 bg-white rounded-2xl shadow-lg">
        <form
          onSubmit={handleSubmit(onsubmit)}
          className="flex flex-col p-5 gap-5"
        >
          <input
            {...register("name", { required: "name is required" })}
            className="border rounded px-3 py-2"
            type="text"
            placeholder="name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
          <input
            {...register("email", { required: "email is required" })}
            className="border rounded px-3 py-2"
            type="email"
            placeholder="email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
          <input
            {...register("contact", {
              required: "contact is required",
              minLength: 10,
              maxLength: 10,
            })}
            className="border rounded px-3 py-2"
            type="tel"
            placeholder="contact"
          />
          {errors.contact && (
            <p className="text-red-500 text-sm">{errors.contact.message}</p>
          )}
          <input
            {...register("image", { required: "image is required" })}
            className="border rounded px-3 py-2"
            type="url"
            placeholder="image URL"
          />
          {errors.image && (
            <p className="text-red-500 text-sm">{errors.image.message}</p>
          )}
          <button
            type="submit"
            className="bg-blue-600 px-3 py-2 rounded text-white"
          >
            submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
