import { MongoClient } from "mongodb";

// Paste your Atlas connection string here
const uri = "mongodb+srv://<username>:<password>@cluster0.ydphvsh.mongodb.net/shopDB?retryWrites=true&w=majority";

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("shopDB"); // your database name

    const categories = db.collection("categories");
    const products = db.collection("products");

    // Insert categories
    await categories.insertMany([
      { _id: 1, name: "Smartphones", description: "Latest smartphones", createdAt: new Date() },
      { _id: 2, name: "Smartwatch", description: "Advanced smartwatches", createdAt: new Date() }
    ]);

    // Insert products
    await products.insertMany([
      { _id: 1, name: "iPhone 15 Pro Max", price: 1199, category: 1, createdAt: new Date() },
      { _id: 2, name: "Samsung Galaxy S24 Ultra", price: 1299, category: 1, createdAt: new Date() }
    ]);

    // Query
    const allProducts = await products.find().toArray();
    console.log("Products:", allProducts);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();
