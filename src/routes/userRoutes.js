const express = require("express");

const router = express.Router();

const { signup,
        upsertUser,
        getUserByEmail,
        getUserById } = require("../controllers/userController");

router.post("/users/signup", signup);
router.put("/users/:id", upsertUser);
router.get("/users/by-email", getUserByEmail);
router.get("/users/:id", getUserById);
module.exports = router;