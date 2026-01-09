const mongoose = require('mongoose')
require('dotenv').config()
const url = process.env.MONGOODB_URL
mongoose.connect(url)
console.log("Mongodb is connected")


const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    redirectURL: {
      type: String,
      required: true,
    },
    visitHistory: [{ timestamp: { type: Number } }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
  },
  { timestamps: true }
);




const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);






const URL= mongoose.model("url",urlSchema)
const User = mongoose.model("user", userSchema);
module.exports= {
    URL,
    User
}




