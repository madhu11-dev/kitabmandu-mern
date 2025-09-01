const express = require("express");

const connectDatabase = require("./Database/database");

const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const cors = require("cors");
const acceptFormData = require("express-fileupload");
const passport = require("passport");
const cookieSession = require("cookie-session");

const app = express();

app.use(
  cookieSession({
    name: "session",
    keys: ["Key1"],
    maxAge: 24 * 60 * 60 * 100,
  })
);
app.use(passport.initialize());
app.use(passport.session());

//Configure cors policy
const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET,POST,PUT,DELETE",
  credentials: true,
  optionSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Express JSON config
app.use(express.json());

//Config form data
app.use(acceptFormData());

//Make a static public folder
app.use(express.static("./public"));

// Connecting  to Database
connectDatabase();

dotenv.config();

//Defining the port
const PORT = process.env.PORT;

app.get("/test", (req, res) => {
  res.send("Test api is working..");
});

app.use("/api/user", require("./Route/userRoutes"));
app.use("/api/book", require("./Route/bookRoutes"));
app.use("/api/cart", require("./Route/cartRoutes"));
app.use("/api/wishlist", require("./Route/wishlistRoutes"));

//Starting the server
app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT} !`);
});

//exporting
module.exports = app;
