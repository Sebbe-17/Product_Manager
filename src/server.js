import express from "express";

const app = express();


// Array
let products = [
    {
        id: 1,
        name: "Svart T-Shirt",
        sku: "TSH-001",
        price: 199,
        description: "Svart T-shirt i bomull"
    },
    {
        id: 2,
        name: "Vit T-Shirt",
        sku: "TSH-002",
        price: 199,
        description: "Vit T-shirt i bomull"
    },
    {
        id: 3,
        name: "Blå Hoodie",
        sku: "HOD-001",
        price: 499,
        description: "Blå hoodie med huva"
    }
];

const port = process.env.PORT || 8000;

// middleware
app.use(express.static("public"));
app.use(express.json());

// Endpoint
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        sku: req.body.sku,
        price: req.body.price,
        description: req.body.description
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
