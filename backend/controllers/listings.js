const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.json({ success: true, allListings });
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author" },
    })
    .populate("owner");
  if (!listing) {
    return res.status(404).json({ success: false, message: "Listing you requested for does not exist" });
  }
  res.json({ success: true, listing });
};

module.exports.createListing = async (req, res, next) => {
  let url, filename;
  if (req.file) {
    url = req.file.path;
    filename = req.file.filename;
  }
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  if (url && filename) {
    newListing.image = { url, filename };
  }
  await newListing.save();
  res.json({ success: true, message: "New Listing Created", listing: newListing });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  res.json({ success: true, message: "Listing Updated", listing });
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  res.json({ success: true, message: "Listing Deleted", listing: deletedListing });
};

module.exports.iconListings = async (req, res) => {
  const { category } = req.params;
  try {
    let listings;
    if (category === "trend") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(8);
    } else if (category === "rooms") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(5, 8);
    } else if (category === "city") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(8, 10);
    } else if (category === "mountain") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(4, 10);
    } else if (category === "castles") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(1, 3);
    } else if (category === "pool") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(5, 8);
    } else if (category === "camp") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(8, 10);
    } else if (category === "farm") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(4, 10);
    } else if (category === "arctic") {
      listings = await Listing.find({}).sort({ price: 1 }).limit(1, 3);
    } else {
      listings = await Listing.find({ category });
    }
    if (!listings || listings.length === 0) {
      return res.status(404).json({ success: false, message: `No listings found for category: ${category}` });
    }
    res.json({ success: true, allListings: listings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
