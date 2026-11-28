const express = require("express");
const sequelize = require("./src/config/database");
const userRoutes = require("./src/routes/userRoutes");
const postRoutes = require("./src/routes/postRoutes");
const commentRoutes = require("./src/routes/commentRoutes");

require("./src/models/associations");

const app = express();
app.use(express.json());

app.use(userRoutes);
app.use(postRoutes);
app.use(commentRoutes);

sequelize.sync({alter:true})
.then(()=>{
    console.log("Database connected and tables created");
})
.catch((error)=>{
    console.log(error);
});

app.listen(3000,()=>{
    console.log("Server running on port 3000")
});
