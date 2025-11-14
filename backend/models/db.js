import mongoose from "mongoose";
import dotevn from "dotenv";

dotevn.config();

export const dbConnection = async () => {
  await mongoose
    .connect(process.env.DBURL)
    .then(() => {
      console.log("Db connection stablished");
    })
    .catch((err) => {
      console.log(`Db connection failed ${err}`);
    });
};
