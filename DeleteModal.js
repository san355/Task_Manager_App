import React from "react";

function DeleteModal({ show, onCancel, onConfirm }) {

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <h3>Delete Task</h3>

        <p>Are you sure you want to delete this task?</p>

        <div className="modal-buttons">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteModal;