import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { signupSchema , signinSchema } from "./types/type.js";
import { UserModel } from "./models/models.js";

const app = express();
const port = 3000;

dotenv.config();
app.use(express.json());

try{
  mongoose.connect("mongodb+srv://mayanksaini0416_db_user:%40Mayank0416@cluster0.v0rdlpc.mongodb.net/100x-exam");
   console.log('MongoDB connected');
  }catch(err){
  console.error(err)
  }
  

app.get("/", (req, res) => {
  res.json({ msg: "server is    running " });
});

app.post("/auth/signup", async (req, res) => {
  try {
    const parsedPayload = signupSchema.safeParse(req.body);

    if (!parsedPayload.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid input",
        errors: parsedPayload.error.flatten().fieldErrors,
      });
    }
    console.log("BODY:", req.body);

    const { name, email, password, role } = parsedPayload.data;
   
    console.log(parsedPayload)
    const user = await UserModel.findOne({
      email: email,
    });

    if (user) {
      return res.status(400).json({
        success: false,
        error: "Email already exists",
      });
    }
    const hashedPassword = await bcrypt.hash(password , 10)

   
    const newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword, 
      role,
    });

    res.status(201).json({
      success: true,
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

app.post("/auth/login", async (req, res) => {
    try{
         const parsedPayload = signinSchema.safeParse(req.body);

         if (!parsedPayload.success) {
          return res.status(400).json({
            success: false,
            message: "Invalid input",
            errors: parsedPayload.error.flatten().fieldErrors,
           });
        }

    const { email, password} = parsedPayload.data;
      

    const user = await UserModel.findOne({
      email: email,
    });

    if(!user){
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
      return res.status(400).json({ msg : "inavlid credentials"})
    }
 
    const token = jwt.sign(
      {userId : user._id, role : user.role},
      process.env.JWT_SECRET,
       { expiresIn: "7d" }
      )

     res.json({
      success:true,
      token
     }) 
    }catch(err){
res.status(500).json({ message: "Server error" });
    }
});



app.post("/auth/me",(req,res)=>{})
app.post("/class/:id/add-student" , (req,res)=>{})

app.post("/attendance/start" , (req,res)=>{})


app.get("/auth/me",(req,res)=>{})
app.get("/class/:id",(req,res)=>{})

app.get("/students", (req,res)=>{})
app.get("/class/:id/my-attendance" , (req,res)=>{})

app.listen(port);
