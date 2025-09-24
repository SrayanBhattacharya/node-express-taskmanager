import express from "express";
import tasks from "./routes/tasks.js";
const app = express();

const PORT = 5000;

// middleware
app.use(express.json());

app.use("/api/v1/tasks", tasks);

app.listen(PORT, () => {
  console.log(`Server is listening on PORT : ${PORT}....`);
});
