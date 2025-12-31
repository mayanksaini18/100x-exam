import mongoose from "mongoose";


const User =  new mongoose.Schema({

  name: String,
  email: {type:String , unique : true},
  password: String, // hashed with bcrypt
  role: String

})

const Class = new mongoose.Schema({
 
  className: String,
  teacherId:{
    type: mongoose.Types.ObjectId,
    ref: "User"
  },
  studentIds:{
    type: [mongoose.Types.ObjectId],
    ref: "User"
  }
  
})

const Attendence = new mongoose.Schema({
  
    status: String, // e.g., "Present", "Absent"
    classId: {
        type:mongoose.Types.ObjectId,
        ref : "Class"
    },
    studentId:{
        type : mongoose.Types.ObjectId,
        ref:"User"
    } 
})

export const UserModel = mongoose.model("User" , User)
export const ClassModel = mongoose.model("Class" , Class)
export const AttendenceModel = mongoose.model("Attendence" , Attendence)
