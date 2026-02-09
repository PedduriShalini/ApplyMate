const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const applicationRoutes = require("./routes/applications");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("Mongodb connected"))
.catch((err)=>console.log(err));

app.get("/",(req,res)=>{
  res.send("Server is running");
});

app.listen(5000,()=>{
  console.log("server started on port 5000");
});
