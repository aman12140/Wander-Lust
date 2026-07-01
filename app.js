const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");

// ======================
// ENV CONFIG
// ======================
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

// ======================
// CORE IMPORTS
// ======================
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const path = require("path");
const session = require("express-session");


const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const ExpressError = require("./utils/ExpressError");
const User = require("./models/user");

const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

const app = express();

// ======================
// DB CONNECTION
// ======================
const dbUrl = process.env.ATLASDB_URL;

async function main() {
  if (!dbUrl) {
    throw new Error("ATLASDB_URL is not defined in .env");
  }

  console.log("Connecting to MongoDB...");

  await mongoose.connect(dbUrl, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log("MongoDB Connected");
}

main().catch((err) => {
  console.error("MongoDB Connection Error:");
  console.error(err.message);
});

// ======================
// MIDDLEWARE
// ======================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// ======================
// VIEW ENGINE
// ======================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

// ======================
// SESSION
// ======================
const MongoStore = require("connect-mongo");

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: "9fK!d@91Xz#LmQ8pVw@73nT!aZ",
  },
  touchAfter: 24 * 3600,
});

app.use(
  session({
    store,
    secret: "9fK!d@91Xz#LmQ8pVw@73nT!aZ",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  })
);

// ======================
// PASSPORT
// ======================
app.use(passport.initialize());
app.use(passport.session());

// ======================
// FLASH (MISSING IN YOUR FLOW)
// ======================
app.use(flash());

// ======================
// GLOBAL LOCALS (MOST IMPORTANT)
// ======================
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user || null;
  next();
});


// ======================
// ROUTES
// ======================
app.get("/", (req, res) => {
  res.render("home");
});

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// ======================
// DEBUG
// ======================
app.get("/check", (req, res) => {
  res.send(req.user);
});

// ======================
// 404 HANDLER
// ======================
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

// ======================
// ERROR HANDLER
// ======================
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).render("error.ejs", {
    statusCode,
    message: err.message || "Something went wrong"
  });
});
// ======================
// START SERVER
// ======================
app.listen(3000, () => {
  console.log("Server Running On Port 3000");
});