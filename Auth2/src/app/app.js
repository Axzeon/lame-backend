import express from "express";
import route from "../routes/user.route.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth2", route);

export default app;
