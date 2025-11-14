import { ensureAuthentication } from "../middlewares/Auth.js";
import express from "express";
const ProductRouter = express.Router();

ProductRouter.get("/", ensureAuthentication, (req, res) => {
  res.status(200).json([
    {
      name: "Mobile",
      price: 20000,
    },
    {
      name: "Bike",
      price: 60000,
    },
  ]);
});

export default ProductRouter;
