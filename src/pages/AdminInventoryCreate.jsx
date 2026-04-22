import { createInventory } from "../services/inventoryApi";
import InventoryForm from "../components/inventory/InventoryForm";

export default function AdminInventoryCreate() {
  const handleSubmit = async (formData) => {
    await createInventory(formData);
    window.location = "/";
  };

  return (
    <div>
      <h1>Create Inventory</h1>
      <InventoryForm onSubmit={handleSubmit} />
    </div>
  );
}