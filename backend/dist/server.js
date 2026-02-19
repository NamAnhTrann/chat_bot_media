"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv").config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: [
        "http://localhost:4200",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
const chat_router_1 = __importDefault(require("./router/chat_router"));
app.use('/api', chat_router_1.default);
app.get("/", (req, res) => {
    res.send("Backend is running - testing aws");
});
const server = app.listen(process.env.PORT_NO, function () {
    console.log("Connected to port " + process.env.PORT_NO);
});
server.on("error", function (err) {
    console.error("Cannot start server:", err);
});
