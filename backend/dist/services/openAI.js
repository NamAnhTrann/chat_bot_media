"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.askLLM = askLLM;
const openai_1 = __importDefault(require("openai"));
const openAI = new openai_1.default({
    apiKey: process.env.OPENAI_KEY,
});
async function askLLM(prompt) {
    const completion = await openAI.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: prompt },
        ],
        temperature: 0.7
    });
    return completion.choices[0].message.content;
}
