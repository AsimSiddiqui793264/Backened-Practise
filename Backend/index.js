import dotenv from "dotenv";
dotenv.config();
import { app } from "./src/app.js";
import connectDB from "./src/db/index.js";

const PORT = process.env.PORT || 3000 ;

connectDB()
.then(() =>{
    app.listen(PORT , () =>{
        console.log(`Server is runing on http://localhost:${PORT}`);
    });

    app.on("error" , (error) =>{
        console.log(`Server error is : ${error}`);
        throw error;
    });
})
.catch((error) =>{
    console.log(`Database connection error is : ${error}`);
});