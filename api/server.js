import express from 'express';
import  path from "path";
import cors from 'cors';
import {config} from "dotenv"
import dbConnection from './config/db.js';
import authRoutes from "./routes/authRoutes.js";
import incomeRoutes from "./routes/incomeRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import { fileURLToPath } from 'url';

config({ path: "./config/config.env" });

const app = express();

// Middleware to handle CORS
app.use(
    cors({
        origin:process.env.Client_URL || "*",
        methods: ["GET","POST","PUT", "DELETE"],
        allowedHeaders: ["Content-Type","Authorization"],
    })
)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
dbConnection();

app.use("/api/v1/auth",authRoutes);

app.use("/api/v1/income",incomeRoutes);

app.use("/api/v1/expense",expenseRoutes);


app.use("/api/v1/dashboard",dashboardRoutes);

app.use("/uploads",express.static(path.join(__dirname,"uploads")));

const PORT = process.env.PORT || 5000 ;
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});




export default app;