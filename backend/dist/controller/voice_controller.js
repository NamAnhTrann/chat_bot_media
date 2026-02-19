"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.conversation = void 0;
const openAI_1 = require("../services/openAI");
const conversation = async function (req, res, next) {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({
                success: false,
                message: " Message is required",
            });
        }
        const reply = await (0, openAI_1.askLLM)(message);
        return res.json({
            success: true,
            reply: reply.trim(),
        });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err });
    }
};
exports.conversation = conversation;
