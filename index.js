import express from "express";
import cors from "cors";
import path from "path";
import authRoute from "./routers/user.route.js";
import movieRoute from "./routers/movie.route.js";
import ticketRoute from "./routers/ticket.route.js";
import scheduleRoute from "./routers/schedule.route.js";

const app = express();

app.use(express.json());
app.use(cors({
  origin: "http://localhost:3001",
  credentials: true
}));

const imagepath = express.static(path.join(process.cwd(), 'uploads'));
app.use('/image', imagepath);

app.use("/auth", authRoute);
app.use("/movies", movieRoute);
app.use("/tickets", ticketRoute);
app.use("/schedules", scheduleRoute);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});