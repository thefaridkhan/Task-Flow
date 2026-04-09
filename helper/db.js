import mongoose from "mongoose";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_DB_URI, {
            dbName: "work-manager",
        });

        console.log("Database successfully connected...");

    } catch (error) {
        console.error("Failed to connect to the database:", error.message);
        throw new Error("Database connection failed: " + error.message);
    }
}