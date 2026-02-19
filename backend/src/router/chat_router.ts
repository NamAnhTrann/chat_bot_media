import express from "express";
import { Conversation } from "openai/resources/conversations.js";
import { conversation } from "../controller/voice_controller";

const router = express.Router();

router.post('/chat', conversation);


export default router;
