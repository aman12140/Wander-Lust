const express = require("express");
const router = express.Router();

const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync");
const { saveRedirectUrl } = require("../middleware");

const userController = require("../controllers/user");

// ======================
// SIGNUP
// ======================
router.get("/signup", userController.renderSignupForm);

router.post("/signup", wrapAsync(userController.signup));

// ======================
// LOGIN (FIXED)
// ======================
router.get("/login", userController.renderLoginForm);

router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  (req, res) => {
    const redirectUrl = res.locals.redirectUrl || "/listings";

    req.flash("success", "Welcome back!");
    return res.redirect(redirectUrl); // 🔥 MUST RETURN
  }
);

// ======================
// LOGOUT
// ======================
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.flash("success", "Logged out successfully!");
    res.redirect("/listings");
  });
});

module.exports = router;
