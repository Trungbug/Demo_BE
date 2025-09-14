require("dotenv").config(); // load biến môi trường từ .env
const connectDB = require("./config/db");
const app = require("./app");

const PORT = process.env.PORT || 5000;

// Kết nối DB trước khi chạy server
connectDB();

app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
