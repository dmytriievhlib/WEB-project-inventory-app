import { useState } from "react";

export default function InventoryForm({ onSubmit, initialData = {} }) {
  const [name, setName] = useState(initialData.inventory_name || "");
  const [description, setDescription] = useState(initialData.description || "");
  const [photo, setPhoto] = useState(null);
  const [fileName, setFileName] = useState("Файл не вибрано");
  const [quantity, setQuantity] = useState(initialData.quantity || 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) {
      alert("Name is required");
      return;
    }

    const formData = new FormData();
    formData.append("inventory_name", name);
    formData.append("description", description);
    formData.append("quantity", quantity);
    if (photo) formData.append("photo", photo);

    onSubmit(formData);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setFileName(file.name);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
      type="number"
      placeholder="Quantity"
      value={quantity}
      onChange={(e) => setQuantity(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* КАСТОМНА КНОПКА */}
      <div className="file-upload">
        <label className="file-btn">
          Вибрати файл
          <input type="file" onChange={handleFileChange} hidden />
        </label>

        <span className="file-name">{fileName}</span>
      </div>

      <button type="submit">Save</button>
    </form>
  );
}