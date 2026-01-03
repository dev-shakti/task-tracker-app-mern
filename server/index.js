import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ConnectToDB from "./db/db.js";
import taskRoute from "./route/task.route.js";

dotenv.config();

//db call
ConnectToDB();

//initialize app
const app = express();

//loading env variables
const PORT = process.env.PORT || 3000;

//middlware
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

//routes
app.use("/api/task", taskRoute);

app.listen(PORT, () => {
  console.log(`App listening to port:${PORT}`);
});
