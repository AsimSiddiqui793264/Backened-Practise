import asyncHandler from "../utils/AsyncHandler.js";
import { User } from "../models/user.model.js";
import {ApiError} from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import dotenv from "dotenv";
dotenv.config();

const registerUser = asyncHandler(async (req , res) =>{
    const { fullName , email , userName , password } = req.body;

    if (
        [fullName , userName , email , password].some((fields) => !fields || fields.trim() == "")
    ) {
        throw new ApiError(
            400 ,
            "All fields are required"
        )
    }

   const userExists = await User.findOne({
    $or : [{userName} , {email}]
   });

   if (userExists) {
    throw new ApiError(
        400 , "User already exists with this email or userName"
    )}

const user = await User.create({
    fullName,
    email,
    userName,
    password,
});

const userCreated = await User.findById(user._id).select("-password -refreshToken");

if (!userCreated) {
    throw new ApiError(
        400 , "User not created , please try again later."
    )
};

return res
.status(200)
.json(
    new ApiResponse(
        200, 
        userCreated,
        "User registered successfully."
    )
)

});

export { registerUser };