export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal">
  <div className="modal-content">
    <p>Are you sure you want to delete?</p>
    <button onClick={onConfirm}>Yes</button>
    <button className="delete-btn" onClick={onCancel}>No</button>
  </div>
</div>
  );
}