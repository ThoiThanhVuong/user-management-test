require("dotenv").config();
const express =require("express");
const cors= require("cors");
const userRouter = require("./routes/user.route");
const errorHandler = require('./middlewares/error.middleware')
const {connectDB} = require("./config/db");


const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/users",userRouter);
app.use(errorHandler)

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})