const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");

const app = express();

const userModel = require("./models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// MIDDLEWARE

app.set("view engine", "ejs");

app.use(cookieParser());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(express.static(path.join(__dirname, "public")));


// HOME PAGE

app.get("/", function (req, res) {

    res.render("index");

});


// CREATE USER

app.post("/create", function (req, res) {

    let { username, email, password, age } = req.body;

    bcrypt.genSalt(10, (err, salt) => {

        bcrypt.hash(password, salt, async (err, hash) => {

            let createdUser = await userModel.create({

                username,
                email,
                password: hash,
                age

            });

            let token = jwt.sign(
                { email },
                "shhhhhhhhhhhhhhhhhh"
            );

            res.cookie("token", token);

            return res.render("login", {

                success: "Sign up successful",
                error: null

            });

        });

    });

});


// LOGIN PAGE

app.get("/login", function (req, res) {

    res.render("login", {

        error: null,
        success: null

    });

});


// LOGIN USER

app.post("/login", async function (req, res) {

    let user = await userModel.findOne({

        email: req.body.email

    });

    if (!user) {

        return res.render("login", {

            error: "User not found",
            success: null

        });

    }

    bcrypt.compare(

        req.body.password,
        user.password,

        function (err, result) {

            if (result) {

                let token = jwt.sign(

                    { email: user.email },
                    "shhhhhhhhhhhhhhhhhh"

                );

                res.cookie("token", token);

                return res.render("login", {

                    error: null,
                    success: "Login successful"

                });

            }

            else {

                return res.render("login", {

                    error: "Wrong password",
                    success: null

                });

            }

        }

    );

});


// LOGOUT

app.post("/logout", (req, res) => {

    res.clearCookie("token");

    res.render("login", {

        error: null,
        success: "Logout successful"

    });

});


// SERVER

app.listen(3000, function () {

    console.log("Server running on port 3000");

});