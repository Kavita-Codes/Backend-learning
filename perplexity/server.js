import app from './src/app.js';
import connectDB from './src/config/database.js';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT;

// Connect to Database
connectDB();

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
