const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const cors = require("cors");
const followRouter = require("./routes/follow.routes")

app.use(express.json());
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    return callback(null, origin);
  },
  credentials: true,
}));
app.use(cookieParser());

const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes"); 
const userRouter = require("./routes/user.routes");

app.get("/", (req, res) => {
  res.json({
    message: "Instagram Clone Backend is running"
  });
});

app.use("/api/auth",authRouter);
app.use("/api/post",postRouter); 
app.use("/api/user",userRouter);
app.use("/api/follow",followRouter);

module.exports = app;