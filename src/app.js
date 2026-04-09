import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import musicRouter from "./routes/music.routes.js";
import multer from "multer";

const app = express();
app.use(express.json())
app.use(cookieParser())

const upload = multer({storage: multer.memoryStorage()})

app.use("/api/auth", authRouter)
app.use("/api/music", upload.single("music"), musicRouter)

export default app;