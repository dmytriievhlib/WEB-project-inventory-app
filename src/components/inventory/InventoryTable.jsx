import { useContext, useState } from "react";
import { InventoryContext } from "../../store/InventoryContext";
import { deleteInventory } from "../../services/inventoryApi";
import ConfirmModal from "./ConfirmModal";

export default function InventoryTable() {
  const { items, loading, loadInventory } = useContext(InventoryContext);
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = async () => {
    await deleteInventory(deleteId);
    setDeleteId(null);
    loadInventory();
  };

  if (loading) return <p>Loading...</p>;
  if (items.length === 0) return <p>No inventory</p>;

  return (
    <div>
      <h2>Inventory</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Description</th>
            <th>Photo</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.inventory_name}</td>
              <td>{item.quantity}</td>
              <td>{item.description}</td>
              <td>
                <img src={item.photo} style={{ width: "50px", borderRadius: "6px" }} />
              </td>
             <td>
              <a href={`/details/${item.id}`}>View</a>
              <a href={`/edit/${item.id}`}>Edit</a>
              <button
              className="delete-btn"
              onClick={() => setDeleteId(item.id)}
              >
                Delete
              </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {deleteId && (
        <ConfirmModal
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}