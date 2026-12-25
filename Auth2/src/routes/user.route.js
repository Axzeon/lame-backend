import { Router } from "express";
import bcrypt from "bcryptjs";
import usermodel from "../model/userModel.js";
import dotenv from "dotenv";
import config from "../config/config.js";
import {
  generatetoken,
  verifyAcesstoken,
  verifyRefreshtoken,
} from "../utils/auth.js";

dotenv.config();
const route = Router();

route.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const user = await usermodel.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
  });

  const { accessToken, refreshToken } = generatetoken({
    userid: user._id,
  });

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });

  res.status(201).json({
    message: "user added succesfully",
    data: {
      user: {
        name,
        email,
      },
    },
    accessToken,
  });
});

route.get("/me", async (req, res) => {
  const accestoken = req.headers.authorization?.split(" ")[1];

  try {
    const decoded = verifyAcesstoken(accestoken);
    const user = await usermodel.findById(decoded.id);
    res.status(200).json({
      data: {
        user: {
          name: user.name,
          email: user.email,
        },
      },
      accestoken,
    });
  } catch (error) {
    return res.status(401).json({
      message: "unauthorized , invalid or expired accesstoken",
    });
  }
});

route.post("/refresh", async (req, res) => {
  const refreshtoken = req.cookies.refreshToken;

  if (!refreshtoken) {
    return res.status(401).json({
      message: "unauthorized ,refresh token not found ",
    });
  }

  try {
    const decoded = await verifyRefreshtoken(refreshtoken);
    const user = await usermodel.findById(decoded.id);
    if (refreshtoken !== user.refreshToken) {
      user.refreshToken = null;
      await user.save();
      return res.status(401).json({
        message: "unauthorized , refresh token mismatch",
      });
    }

    const { accessToken, refreshToken: newrefreshToken } = generatetoken({
      userid: user._id,
    });
    res.cookie("refreshToken", newrefreshToken, { httpOnly: true });
    user.refreshToken = newrefreshToken;
    await user.save();

    res.status(200).json({
      message: "tokens refreshed succesfully",
      accessToken,
    });
  } catch (error) {
    return res.status(401).json({
      message: "unauthorized, invalid or expired refresh token ",
    });
  }
});

export default route;
