export default function Header({
  stats,
  progress,
  tab,
  setTab,
}) {
  return (
    <div className="header">

      <div className="overlay">

        <div className="title-small">
          ✈ Your Journey
        </div>

        <h1 className="title">
          Wanderlust List
        </h1>

        <p className="subtitle">
          Every dream starts with a destination.
        </p>

        <div className="progress-card">

          <div className="progress-top">

            <div>

              <span className="big-number">
                {stats.visited}
              </span>

              <span className="small-text">
                of {stats.total} visited
              </span>

            </div>

            <div className="percentage">
              {progress}%
            </div>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
              }}
            ></div>

          </div>

          <div className="stats-row">

            <div>

              <h3>{stats.pending}</h3>

              <p>Pending</p>

            </div>

            <div>

              <h3>{stats.visited}</h3>

              <p>Visited</p>

            </div>

            <div>

              <h3>{stats.continents}</h3>

              <p>Continents</p>

            </div>

          </div>

        </div>

        <div className="tabs">

          <button
            className={tab === "list" ? "active" : ""}
            onClick={() => setTab("list")}
          >
            🗺 My List
          </button>

          <button
            className={tab === "add" ? "active" : ""}
            onClick={() => setTab("add")}
          >
            + Add Place
          </button>

        </div>

      </div>

    </div>
  );
}