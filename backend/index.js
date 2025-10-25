import express from "express"
import ContractRoute from "./routes/contract.route.js"
import cors from "cors"
const app=express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))
app.use(express.json());



app.use("/",ContractRoute)

app.listen(3000,()=>{
    console.log("Server is working");
})