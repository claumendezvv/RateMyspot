const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname)));


// TEMPORARY DATA
let users = [];
let places = [
  {
    id: 1,
    name: "Café Aurora",
    category: "Café",
    rating: 4.7,
    tags: ["Pet Friendly", "WiFi", "Outdoor"]
  }
];


// HOME
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});


// GET PLACES
app.get("/api/places", (req, res) => {
  res.json(places);
});


// ADD PLACE
app.post("/api/places", (req, res) => {
  const newPlace = req.body;

  newPlace.id = places.length + 1;

  places.push(newPlace);

  res.json({
    message: "Place added successfully",
    place: newPlace
  });
});


// SIGN UP
app.post("/api/signup", (req, res) => {

  const user = {
    username: req.body.username,
    email: req.body.email,
    password: req.body.password
  };

  users.push(user);

  res.json({
    message: "User registered successfully",
    user
  });
});


// LOGIN
app.post("/api/login", (req, res) => {

  const { email, password } = req.body;

  const foundUser = users.find(
    user =>
      user.email === email &&
      user.password === password
  );

  if (foundUser) {
    res.json({
      success: true,
      message: "Login successful"
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid credentials"
    });
  }
});


// REVIEWS
app.post("/api/reviews", (req, res) => {

  res.json({
    message: "Review submitted successfully",
    review: req.body
  });
});


app.listen(PORT, () => {
  console.log(`RateMySpot server running on http://localhost:${PORT}`);
});