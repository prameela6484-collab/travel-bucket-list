export default function DestinationCard({
  destination,
  toggleVisited,
  deleteItem,
}) {
  return (
    <div className="destination-card">

      {/* Top Section */}

      <div className="card-header">

        <div className="emoji">
          {destination.emoji}
        </div>

        <div className="card-title">

          <h2>{destination.place}</h2>

          <p>{destination.country}</p>

        </div>

        <div
          className={
            destination.visited
              ? "status visited"
              : "status pending"
          }
        >
          {destination.visited ? "Visited" : "Pending"}
        </div>

      </div>

      {/* Body */}

      <div className="card-body">

        <p>
          <strong>Continent :</strong>{" "}
          {destination.continent}
        </p>

        <p>
          <strong>Vibe :</strong>{" "}
          {destination.vibe || "No description"}
        </p>

        <p>
          <strong>Priority :</strong>{" "}

          <span
            className={`priority ${destination.priority}`}
          >
            {destination.priority}
          </span>

        </p>

        {destination.visited && (

          <p>

            <strong>Visited Year :</strong>{" "}

            {destination.year}

          </p>

        )}

      </div>

      {/* Footer */}

      <div className="card-footer">

        <button
          className="visit-btn"
          onClick={() =>
            toggleVisited(destination._id)
          }
        >
          {destination.visited
            ? "Mark Pending"
            : "Mark Visited"}
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            deleteItem(destination._id)
          }
        >
          Delete
        </button>

      </div>

    </div>
  );
}