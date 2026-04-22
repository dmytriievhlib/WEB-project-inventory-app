import { useEffect, useState } from "react";
import { getInventoryById } from "../services/inventoryApi";
import InventoryDetails from "../components/inventory/InventoryDetails";

export default function AdminInventoryDetails() {
  const [item, setItem] = useState(null);
  const id = window.location.pathname.split("/").pop();

  useEffect(() => {
    getInventoryById(id).then((res) => setItem(res.data));
  }, []);

  return (
    <div>
      <InventoryDetails item={item} />
    </div>
  );
}