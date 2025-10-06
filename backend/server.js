import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3300;

app.use(cors());
app.use(express.json());

app.use("/images", express.static(path.join(__dirname, "images")));

const products = [
  { id: 1, name: "Laptop", price: 60000, imageUrl: "http://localhost:3300/images/laptop-img.avif", },
  { id: 2, name: "Headphones", price: 3000, imageUrl: "http://localhost:3300/images/headphone.webp", },
  { id: 3, name: "Keyboard", price: 1500, imageUrl: "http://localhost:3300/images/wiresless-mini-keyboards.jpg", },
  { id: 4, name: "Mouse", price: 1000, imageUrl: "http://localhost:3300/images/mouse.jpeg" },
  { id: 5, name: "Monitor", price: 12000, imageUrl: "http://localhost:3300/images/monitor.webp" },
];

// GET: Products list
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/checkout", (req, res) => {
  console.log("🧾 Order received:", req.body);
  res.json({ message: "✅ Order placed successfully!" });
});


app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));