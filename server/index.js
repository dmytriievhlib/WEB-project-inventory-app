const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

let inventory = [];

// Налаштування збереження фото
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// CREATE
app.post("/register", upload.single("photo"), (req, res) => {
  const { inventory_name, description, quantity } = req.body;

  const newItem = {
    id: Date.now(),
    inventory_name,
    description,
    quantity: Number(quantity) || 0,
    photo: req.file
      ? `http://localhost:4000/uploads/${req.file.filename}`
      : "",
  };

  inventory.push(newItem);
  res.json(newItem);
});

// READ ALL
app.get("/inventory", (req, res) => {
  res.json(inventory);
});

// READ ONE
app.get("/inventory/:id", (req, res) => {
  const item = inventory.find((i) => i.id == req.params.id);
  res.json(item);
});

// UPDATE TEXT
app.put("/inventory/:id", (req, res) => {
  const item = inventory.find((i) => i.id == req.params.id);
  if (item) {
    item.inventory_name = req.body.inventory_name;
    item.description = req.body.description;
    item.quantity = Number(req.body.quantity) || 0;
  }
  res.json(item);
});

// UPDATE PHOTO
app.put("/inventory/:id/photo", upload.single("photo"), (req, res) => {
  const item = inventory.find((i) => i.id == req.params.id);
  if (item && req.file) {
    item.photo = `http://localhost:4000/uploads/${req.file.filename}`;
  }
  res.json(item);
});

// DELETE
app.delete("/inventory/:id", (req, res) => {
  inventory = inventory.filter((i) => i.id != req.params.id);
  res.json({ message: "Deleted" });
});

// Папка з фото
app.use("/uploads", express.static("uploads"));

app.listen(4000, () => console.log("Server started on port 4000"));