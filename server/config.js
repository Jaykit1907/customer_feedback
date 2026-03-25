// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {
//     await mongoose.connect("mongodb+srv://jaykit1907:NLeC4KaUBDCFaPYh@cluster0.h1mdt.mongodb.net/customer_feedback?retryWrites=true&w=majority&appName=Cluster0");
//     console.log("MongoDB Connected");
//   } catch (err) {
//     console.log(err);
//   }
// };

// module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.log("DB Error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;