const {Sequelize} =require("sequelize");
const sequelize = new Sequelize(
    "Assignment5",
    "postgres",
    "Reem@&572005",
    {
       host: "localhost",
       dialect: "postgres",
    }
 );
 module.exports = sequelize;