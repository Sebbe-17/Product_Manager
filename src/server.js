import express from "express";

const app = express();


// Array goes here


const port = process.env.PORT || 8000;

// middleware
app.use(express.static("public"));

// Endpoint
app.get("/api/properties", (req, res) => {
  res.json(properties);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
