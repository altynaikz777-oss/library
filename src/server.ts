import "dotenv/config"; // бірінші жол: .env оқиды
import express from "express";
import helmet from "helmet";
import routes from "./routes";
import { logger } from "./middleware/logger";
import { notFound, errorHandler } from "./middleware/errorhandler";

const app = express();

app.use(helmet()); // қауіпсіздік тақырыптары
app.use(express.json()); // JSON денесін оқиды
app.use(logger); // әр сұрауды жазады

app.use("/api", routes); // барлық route-тар

app.use(notFound); // route-тардан кейін
app.use(errorHandler); // әрқашан ең соңында

app.listen(3000, () => console.log("Server: http://localhost:3000"));
