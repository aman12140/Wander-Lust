const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

main()
    .then(() => initDB())
    .catch((err) => console.log(err));

const initDB = async () => {
    await Listing.deleteMany({});

    const sampleData = initData.data.map((obj) => ({
        ...obj,
        owner: "6a3545deb0d0aab874eb54af", // Existing User _id
    }));

    await Listing.insertMany(sampleData);

    console.log("Database initialized successfully!");
    mongoose.connection.close();
};