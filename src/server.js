import express from "express";
import db from "../db/database.js";

const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(express.static("public"));
app.use(express.json());

// databas
app.get("/api/products", (req, res) => {
    const products = db.prepare(
        "SELECT * FROM products"
    ).all();

    res.json(products);
});

app.post("/api/products", (req, res) => {
    const { name, sku, price, description } = req.body;

    if (!name || !sku || !description ||
        !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({
            error: "Kontrollera att alla fält är ifyllda och priset är större än 0."
        });
    }

    const result = db.prepare(`
        INSERT INTO products (name, sku, price, description)
        VALUES (?, ?, ?, ?)
    `).run(name, sku, price, description);

    const newProduct = db.prepare(
        "SELECT * FROM products WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json(newProduct);
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
