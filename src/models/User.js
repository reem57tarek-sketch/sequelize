const { DataTypes } = require ("sequelize");
const sequelize = require ("../config/database");

const User = sequelize.define("User",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true

    },
    name:{
        type:DataTypes.STRING
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        validate:{
            isEmail:true
        }
    },
    password:{
        type:DataTypes.STRING,
        validate:{
            checkPasswordLength(value){
                if (value.length <= 6){
                    throw new Error("Password must be greater then 6 characters")
                }
            }
        }
    },
    role:{
        type:DataTypes.ENUM("user","admin")
    },
    createdAt:{
        type:DataTypes.DATE
    },
    updatedAt:{
        type:DataTypes.DATE
    }
});

User.beforeCreate((user)=>{
    if (user.name.length <= 2){
        throw new Error("Name must be greater then 2 characters");
    }
});

module.exports = User;