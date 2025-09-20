import { useState } from "react";
import ConfirmDialog from "./components/ConfirmDialog";

export default function App() {
  const [showDialog, setShowDialog] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const handleDelete = () => {
    setShowDialog(true);
  };

  const handleConfirm = () => {
    setActionMessage("✅ Action Confirmed! Item Deleted.");
    setShowDialog(false);
  };

  const handleCancel = () => {
    setActionMessage("❌ Action Cancelled.");
    setShowDialog(false);
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Confirmation Dialog 🔒</h1>

      <button
        onClick={handleDelete}
        style={{
          backgroundColor: "#ff9800",
          color: "white",
          padding: "10px 18px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Delete Item
      </button>

      {showDialog && (
        <ConfirmDialog
          message="Are you sure you want to delete this item?"
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}

      {actionMessage && <p style={{ marginTop: "20px" }}>{actionMessage}</p>}
    </div>
  );
}
