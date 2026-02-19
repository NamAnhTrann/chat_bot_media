"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const user_schema = new mongoose_1.default.Schema({
    user_first_name: {
        type: String,
        required: true,
    },
    user_last_name: {
        type: String,
        required: true,
    },
    user_name: {
        type: String,
        required: true,
        index: true,
        default: function () {
            //return unique username for non-username user
            return "user_" + Date.now();
        },
    },
    user_email: {
        type: String,
        required: true,
        unique: true,
    },
    user_phone_number: {
        type: String,
        required: false,
    },
}, {
    timestamps: true,
});
exports.default = mongoose_1.default.model("User", user_schema);
