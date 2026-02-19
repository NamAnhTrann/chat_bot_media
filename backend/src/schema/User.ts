import mongoose from "mongoose";

const user_schema = new mongoose.Schema(
  {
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
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("User", user_schema);
