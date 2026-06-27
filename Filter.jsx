export default function Filter({
  continent,
  setContinent,
  status,
  setStatus,
  continents,
}) {
  return (
    <div className="filter-container">

      {/* Status Filter */}

      <div className="status-filter">

        <button
          className={status === "all" ? "active" : ""}
          onClick={() => setStatus("all")}
        >
          All
        </button>

        <button
          className={status === "pending" ? "active" : ""}
          onClick={() => setStatus("pending")}
        >
          ✈ Pending
        </button>

        <button
          className={status === "visited" ? "active" : ""}
          onClick={() => setStatus("visited")}
        >
          ✓ Visited
        </button>

      </div>

      {/* Continent Filter */}

      <div className="continent-filter">

        {continents.map((item) => (

          <button
            key={item}
            className={continent === item ? "active" : ""}
            onClick={() => setContinent(item)}
          >
            {item}
          </button>

        ))}

      </div>

    </div>
  );
}