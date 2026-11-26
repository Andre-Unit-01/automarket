import "dotenv/config";

import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    //Connect to MongoDB first
    await connectDatabase();

    //Start Express only after successful connection
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Application startup failed:", error.message);

    //Prevent the API from running without its database
    process.exit(1);
  }
}

startServer();
