import express from "express";
import path from "path";

import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import productRouter from "./src/routes/apartament.js";
import userRouter from "./src/routes/userRoute.js";
// import categoryRouter from "./src/routes/categoryRoute.js";
import cors from "cors";

import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// обворачиваем express в HTTP
const server = http.createServer(app);
// тут настраиваем  Socket
const io = new Server(server, {
  cors: { origin: "*" }, // тут разрешаем все взаимовсвязь с локальной разработкой
});

app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use(cors());

// тут передаем статические файлы из папки (например HTML файлы)
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  console.log("Подключился клиент" , socket.id);

  socket.on("ChatListen" , (msg)=>{
  console.log("Сообщение: " , msg);
  io.emit("Чат Сообщений" , msg)
})

socket.on("disconnect" , ()=>{
  console.log("Отключился клиент", socket.id);
  
})
});



connectDB();

app.use("/api", apartamentRouter);
app.use("/api", userRouter);

const PORT = 5000;

server.listen(PORT, () => {
  console.log("Сервер успешно запущен: " + PORT);
});


