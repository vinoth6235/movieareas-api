import express from 'express';
import moviesRoutes from "./routes/movies.route.js"
import connectDB from './lib/db.js';

const app = express();
const PORT = 5000;

app.use(express.json())

app.use('/movies',moviesRoutes)

connectDB()


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});