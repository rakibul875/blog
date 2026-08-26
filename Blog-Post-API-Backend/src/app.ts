import express, { Application } from "express";
import cors from 'cors';

const app: Application = express();

app.use(cors());
app.use(express.json());

// Router Import
import postRoutes from "./routes/post.routes.js";

app.use('/api/v1/posts', postRoutes);

export default app;
