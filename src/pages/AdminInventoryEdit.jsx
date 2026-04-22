import { useEffect, useState } from "react";
import { getInventoryById, updateInventory, updatePhoto } from "../services/inventoryApi";
import InventoryForm from "../components/inventory/InventoryForm";

export default function AdminInventoryEdit() {
  const [item, setItem] = useState(null);
  const id = window.location.pathname.split("/").pop();

  useEffect(() => {
    getInventoryById(id).then((res) => setItem(res.data));
  }, []);

  const handleSubmit = async (formData) => {
    await updateInventory(id, {
      inventory_name: formData.get("inventory_name"),
      description: formData.get("description"),
      quantity: Number(formData.get("quantity")),
    });

    if (formData.get("photo")) {
      const photoData = new FormData();
      photoData.append("photo", formData.get("photo"));
      await updatePhoto(id, photoData);
    }

    window.location = "/";
  };

  if (!item) return <p>Loading...</p>;

  return (
    <div>
      <h1>Edit Inventory</h1>
      <InventoryForm onSubmit={handleSubmit} initialData={item} />
    </div>
  );
}