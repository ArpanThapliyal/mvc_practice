const express = require("express");
const connectDB = require("./config/db");
const dotenv = require('dotenv');
const productRoutes = require("./routes/productRoutes");

const app = express();
dotenv.config();    // load env

const port = process.env.PORT;

//connect to the database
connectDB();

//parse json requests
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hello!");
})
app.use("/api",productRoutes);

app.listen(port,()=>{
    console.log(`Product app is listning on port : ${port}`);
})