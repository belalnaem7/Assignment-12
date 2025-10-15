import mongoose from "mongoose";
const connectDB = async () => {
  await mongoose
    .connect("mongodb://localhost:27017/SocialApp")
    .then(() => {
      console.log("MongoDB connected success");
    })
    .catch((error) => {
      console.log("MongoDB connected error", error);
    });
};
export default connectDB;
