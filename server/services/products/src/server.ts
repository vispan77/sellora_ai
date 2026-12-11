import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConnect.js";
import productRouter from "./routes/productRoutes.js";
dotenv.config();

const app = express();

app.use(express.json());


const port = process.env.PORT || 8002

//home page for the server
app.get("/", (req, res) => {
    res.json("Welcome to the Products Service")
})

//middlewares for the login and logout routes
app.use("/", productRouter)



//server listening 
app.listen(port, () => {
    console.log(`Products service is listening on port ${port}`);
    dbConnect();
})

