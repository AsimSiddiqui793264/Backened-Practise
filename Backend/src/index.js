import dotenv from "dotenv";
dotenv.config();
import { app } from "./app.js";
import connectDB from "./db/index.js";

const PORT = process.env.PORT || 5000 ;

connectDB()
.then(() =>{
    app.listen(PORT, "127.0.0.1", () => {
  console.log(`✅ Server is running at http://127.0.0.1:${PORT}`);
});


    app.on("error" , (error) =>{
        console.log(`Server error is : ${error}`);
        throw error;
    });

    
})
.catch((error) =>{
    console.log(`Database connection error is : ${error}`);
});