export default function InventoryDetails({ item }) {
  if (!item) return <p>Loading...</p>;

  return (
    <div>
      <h2>{item.inventory_name}</h2>
      <p><b>Quantity:</b> {item.quantity}</p>
      <img src={item.photo} width="200" />
    </div>
  );
}