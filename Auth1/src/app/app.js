import express from "express";
import jwt from "jsonwebtoken";
import usermodel from "../models/user.model.js";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "hello world",
  });
});

app.post("/api/auth/register", async (req, res) => {
  const { email, name, password } = req.body;

  // save data to db\
  const user = await usermodel.create({
    email,
    name,
    password: await bcrypt.hash(password, 10),
  });
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );
  res.status(201).json({
    message: "user created succespully",
    data: {
      user: {
        email,
        name,
        id: user._id,
      },
      token,
    },
  });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await usermodel.findOne({ email });
  const isvalidpass = await bcrypt.compare(password, user.password);

  if (!isvalidpass) {
    return res.status(400).json({
      message: "email or password is invalid",
    });
  }
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  console.log("logged in succesfully");
  res.status(200).json({
    data: {
      user: {
        name: user.name,
        email: user.email,
      },
    },
    token,
  });
});
export default app;
