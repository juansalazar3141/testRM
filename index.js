import express from "express" 
import homeRoutes from "./routes/home.routes.js"
import db from "./db.js"
const app = express()
const port = 3000
const [rows] = await db.query("SELECT * FROM ejercicios")
console.log(rows)

app.use("/RM",homeRoutes)
app.listen(port,()=>{
    console.log("servidor iniciado http://localhost:"+port)
})