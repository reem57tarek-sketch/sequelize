const {Model,DataTypes} = require("sequelize");
const sequelize = require("../config/database");

class Comment extends Model{}

Comment.init(
    {
      id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
      },
     
      content:{
        type:DataTypes.TEXT
      },

      postId:{
        type:DataTypes.INTEGER,
      },

      userId:{
        type:DataTypes.INTEGER
      },

      createdAt:{
        type:DataTypes.DATE
      },

      updatedAt:{
        type:DataTypes.DATE
      },

},
{
     sequelize,
     moduleName:"Comment"
}
);
module.exports = Comment;