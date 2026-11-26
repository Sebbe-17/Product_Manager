import express from "express";
import db from "../db/database.js";

const app = express();
const port = process.env.PORT || 8000;


app.use(express.static("public"));
app.use(express.json());


// 1.
app.get("/api/products", (req, res) => {
    const products = db.prepare(
        "SELECT * FROM products"
    ).all();

    res.json(products);
});

// 2.
app.post("/api/products", (req, res) => {
    const { name, sku, price, description } = req.body;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof sku !== "string" || !sku.trim() ||
        typeof description !== "string" || !description.trim() ||
        !Number.isFinite(price) || price <= 0
    ) {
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


// 3.
app.put("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const { name, sku, price, description } = req.body;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof sku !== "string" || !sku.trim() ||
        typeof description !== "string" || !description.trim() ||
        !Number.isFinite(price) || price <= 0
    ) {
        return res.status(400).json({
            error: "Kontrollera att alla fält är ifyllda och priset är större än 0."
        });
    }

    const result = db.prepare(`
        UPDATE products
        SET name = ?, sku = ?, price = ?, description = ?
        WHERE id = ?
    `).run(name, sku, price, description, id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Produkten hittades inte."
        });
    }

    const updatedProduct = db.prepare(
        "SELECT * FROM products WHERE id = ?"
    ).get(id);

    res.json(updatedProduct);
});


// 4.
app.delete("/api/products/:id", (req, res) => {
    const id = req.params.id;

    const result = db.prepare(
        "DELETE FROM products WHERE id = ?"
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Produkten hittades inte."
        });
    }

    res.status(204).send();
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
