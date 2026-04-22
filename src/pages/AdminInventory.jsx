import InventoryTable from "../components/inventory/InventoryTable";

export default function AdminInventory() {
  return (
    <div className="container">
      <h1>Inventory Admin Panel</h1>
      <a href="/create">+ Add new</a>
      <InventoryTable />
    </div>
  );
}