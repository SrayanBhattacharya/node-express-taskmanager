import express from "express";
import tasks from "./routes/tasks.js";
import { connectDB } from "./db/connect.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = 5000;

app.use(express.static("./public"));
app.use(express.json());

app.use("/api/v1/tasks", tasks);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server is listening on PORT : ${PORT}....`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
