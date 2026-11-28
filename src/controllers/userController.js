const User = require("../models/User");
const signup = async(req,res)=>{
    try{
      const {name,email,password,role}=req.body;
      const existingUser = await User.findOne({where:{email}});
      if (existingUser){
        return res.status(400).json({message:"Email already exists."});
      }
      const user = User.build({name,email,password,role});
      await user.save();

      return res.status(201).json({
        message:"User added successfully.",
        user
      });
    } catch(error){
        return res.status(400).json({message:error.message});
    }
};

const upsertUser = async (req,res) =>{
  try{
    const{id} = req.params;
    const {name,email,password,role} = req.body;
    const [user,created] = await User.upsert(
      {id,email,password,role},
      {
        validate:false
      }
    );
    return res.status(created ? 201:200 ).json({
      message:created
      ?"User created Successfully." :"User updated successfully.",user
    });
  }catch(error){
    return res.status(400).json({
      message : error.message
    });
  }
};
const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

     const user = await User.findOne({
         where: { email }
     });

    if (!user) {
      return res.status(404).json({
         message: "User not found."
      });
    }

    return res.status(200).json(user);

   } catch (error) {
     return res.status(400).json({
       message: error.message
    });
 }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

     const user = await User.findByPk(id, {
       attributes: {
         exclude: ["role"]
        }
     });

    if (!user) {
      return res.status(404).json({
        message: "User not found."
     });
   }

    return res.status(200).json(user);

    } catch (error) {
      return res.status(400).json({
        message: error.message
   });
    }
};

module.exports = {signup,upsertUser,getUserByEmail,getUserById};