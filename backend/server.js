import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './Config/db.js';
import notesRoutes from './routes/notesRoutes.js';
import rateLimiter from './middleware/rateLimiter.js';


dotenv.config();
const app = express();

const PORT = process.env.PORT || 5001;

// Connect to database
connectDB();

app.use(cors());  
app.use(express.json()); // This turns json data into js object
app.use(rateLimiter);

//Routes
app.use("/api/notes", notesRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


