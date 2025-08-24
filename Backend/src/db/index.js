    import dotenv from "dotenv";
    dotenv.config();
    import mongoose from "mongoose";
    import { DB_name } from "../constants.js";

    const connectDB = async () =>{
        try {
            const connectionInstance = await mongoose.connect(`${process.env.MONGOSE_URL}/${DB_name}`);
            console.log(`MongoDb Connected !! DB host : ${connectionInstance.connection.host}`);
        } catch (error) {
            console.log("MongoDB connection error is : " , error);
            process.exit(1);
        }
    };

    export default connectDB;