import Database from "better-sqlite3";
import fs from "node:fs";

const db = new Database("./db/products.db", {
    verbose: console.log
});

const sql = fs.readFileSync("./db/productManager.sql", "utf8");
db.exec(sql);

export default db;
