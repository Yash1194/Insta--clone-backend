const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const cors = require("cors");
const followRouter = require("./routes/follow.routes")

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(cookieParser());

const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes"); 
const userRouter = require("./routes/user.routes");


app.use("/api/auth",authRouter);

app.use("/api/post",postRouter); 

app.use("/api/user",userRouter);
app.use("/api/follow",followRouter);

module.exports = app;