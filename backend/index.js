import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "./models/db.js";
import UserModel from "./models/userSchema.js";
import bodyParser from "body-parser";
import router from "./routes/AuthRoute.js";
import ProductRouter from "./routes/ProductRouter.js";
import cors from "cors";

const app = express();
dotenv.config();
dbConnection();

// Middleware
app.use(bodyParser.json());
app.use(express.json());
app.use(cors());

// Routes
app.use("/auth", router);
app.use("/products", ProductRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
