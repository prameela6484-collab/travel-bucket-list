export default function DeleteModal({ cancel, remove }) {
  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Delete Destination</h2>

        <p>
          Are you sure you want to delete this destination?
        </p>

        <div className="modal-buttons">

          <button
            className="cancel-btn"
            onClick={cancel}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={remove}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}