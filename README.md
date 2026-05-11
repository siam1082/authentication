# 🔐 Authentication System using Express, MongoDB, JWT & bcrypt

A simple and secure authentication system built with:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt Password Hashing
* Cookies
* EJS Templates
* TailwindCSS UI

---

# 🚀 Features

✅ User Registration
✅ Secure Password Hashing
✅ JWT Token Authentication
✅ Cookie-Based Login System
✅ Login & Logout Functionality
✅ Success & Error Messages
✅ Beautiful UI with TailwindCSS

---

# 📦 Packages Used

## Install Main Packages

```bash id="w0mt1u"
npm i express mongoose ejs bcrypt jsonwebtoken cookie-parser
```

## Install Dev Dependency

```bash id="kvj1dg"
npm i nodemon -D
```

---

# 📖 Package Explanation

| Package       | Purpose                |
| ------------- | ---------------------- |
| express       | Creates backend server |
| mongoose      | Connects MongoDB       |
| ejs           | Template engine        |
| bcrypt        | Hashes passwords       |
| jsonwebtoken  | Creates JWT token      |
| cookie-parser | Reads browser cookies  |
| nodemon       | Auto restarts server   |

---

# ⚙️ Project Initialization

```bash id="hknkmt"
npm init -y
```

Creates:

```txt id="c3yybv"
package.json
```

---

# 📁 Folder Structure

```txt id="bhafh4"
project/
│
├── models/
│   └── user.js
│
├── views/
│   ├── index.ejs
│   └── login.ejs
│
├── public/
│
├── app.js
├── package.json
├── package-lock.json
├── README.md
```

---

# 🌐 MongoDB Connection

```js id="4drr13"
mongoose.connect("mongodb://127.0.0.1:27017/authentication")
```

---

# 🧠 User Schema

Defines the structure of user data.

```js id="9e1xsh"
const userSchema = mongoose.Schema({

    username: String,
    email: String,
    password: String,
    age: Number

});
```

---

# 🗂️ User Model

```js id="f24aj4"
module.exports = mongoose.model("user", userSchema);
```

---

# 🛠️ Middleware

```js id="9p29u2"
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(cookieParser());

app.use(express.static(path.join(__dirname, "public")));
```

---

# 🔐 Authentication Flow

## 📝 Sign Up Flow

```txt id="9gd4qn"
User Input
   ↓
Password Hashing
   ↓
Store User in Database
   ↓
Generate JWT Token
   ↓
Store Token in Cookie
   ↓
Sign Up Successful
```

---

# 🔒 Password Hashing

Passwords are encrypted using bcrypt.

## Example

### Normal Password

```txt id="y8s4pd"
123456
```

### Hashed Password

```txt id="shj95k"
$2b$10$......
```

Why hashing?

* Better security
* Real passwords are never stored directly
* Safer database storage

---

# 🪪 JWT Authentication

JWT = JSON Web Token

Used to identify logged-in users securely.

## Create Token

```js id="kxgprf"
jwt.sign(
    { email: user.email },
    "secretkey"
)
```

---

# 🍪 Store JWT in Cookie

```js id="e3w8n0"
res.cookie("token", token)
```

Browser automatically stores the token.

---

# 🔑 Login Flow

```txt id="0s8o53"
User Input
   ↓
Find User by Email
   ↓
Compare Password
   ↓
Generate JWT Token
   ↓
Store Token in Cookie
   ↓
Login Successful
```

---

# ⚖️ Password Compare

```js id="n66s0w"
bcrypt.compare(
    req.body.password,
    user.password
)
```

---

# ❌ Wrong Password

```txt id="c4lq7q"
Wrong password
```

---

# ❌ User Not Found

```txt id="mkym83"
User not found
```

---

# 🚪 Logout Flow

```txt id="om0mxa"
Clear Cookie
   ↓
Logout Successful
```

## Clear Cookie

```js id="23kqqo"
res.clearCookie("token")
```

---

# 🔍 Verify / Decode JWT Token

## Read Token from Cookie

```js id="17i5po"
req.cookies.token
```

## Verify Token

```js id="5k8ynf"
jwt.verify(token, "secretkey")
```

## Extract User Data

```js id="bzkpk3"
email
```

---

# 🛣️ Routes

| Route   | Method | Purpose     |
| ------- | ------ | ----------- |
| /       | GET    | Home Page   |
| /create | POST   | Create User |
| /login  | GET    | Login Page  |
| /login  | POST   | Login User  |
| /logout | POST   | Logout User |

---

# ▶️ Run the Project

## Start Server

```bash id="ykk4p0"
node app.js
```

OR

```bash id="fwd2eg"
npx nodemon app.js
```

---

# ✅ Output Messages

* Sign Up Successful
* Login Successful
* Wrong Password
* User Not Found
* Logout Successful

---

# 💻 Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* EJS
* TailwindCSS

---

# 📌 Author
T H SIAM

Made with ❤️ using Express & MongoDB
