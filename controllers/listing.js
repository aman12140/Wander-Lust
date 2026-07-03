const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

const ExpressError = require("../utils/ExpressError");

// INDEX
module.exports.index = async (req, res) => {
  const { search } = req.query;

  let allListings;

  if (search && search.trim() !== "") {
    allListings = await Listing.find({
      $or: [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          location: {
            $regex: search,
            $options: "i",
          },
        },
        {
          country: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
      ],
    });
  } else {
    allListings = await Listing.find({});
  }

  res.render("listings/index.ejs", {
    allListings,
    search,
  });
};

// NEW PAGE
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// CREATE
module.exports.createListing = async (req, res) => {
    const newListing = new Listing(req.body.listing);

    // 🔥 GEOCODING
    let geoData = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();

    // Validate response
    if (!geoData.body.features.length) {
        req.flash("error", "Invalid location. Please enter a valid place.");
        return res.redirect("/listings/new");
    }

    // Extract coordinates
    const coordinates = geoData.body.features[0].geometry.coordinates;

    // Save geometry
    newListing.geometry = {
  type: "Point",
  coordinates: Array.isArray(coordinates)
    ? coordinates
    : [77.2090, 28.6139]
};
    // Save owner FIRST
    newListing.owner = req.user._id;

    // Save image
    if (req.file) {
        newListing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
    }

    // FINAL SAVE (ONLY ONCE)
    await newListing.save();

    req.flash("success", "New Listing Created!");
    res.redirect(`/listings/${newListing._id}`);
};

module.exports.showListing = async (req, res, next) => {
  const { id } = req.params;

  let listing;
  try {
    listing = await Listing.findById(id)
      .populate("owner")
      .populate({
        path: "reviews",
        populate: {
          path: "author",
        },
      });
  } catch (err) {
    return next(err);
  }

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", {
    listing,
    mapToken: process.env.MAP_TOKEN,
  });
};

// EDIT
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing Not Found!");
        return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { listing });
};

// UPDATE
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        {
            runValidators: true,
            new: true,
        }
    );

    if (!listing) {
        throw new ExpressError(404, "Listing Not Found");
    }

    // Update image if uploaded
    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
        await listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

// DELETE
module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findByIdAndDelete(id);

    if (!listing) {
        throw new ExpressError(404, "Listing Not Found");
    }

    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};