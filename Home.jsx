import { useState, useEffect, useMemo } from "react";

import {
  getDestinations,
  addDestination,
  deleteDestination,
  toggleVisited,
} from "../services/api";

import Header from "../components/Header";
import Filter from "../components/Filter";
import AddDestination from "../components/AddDestination";
import DestinationCard from "../components/DestinationCard";
import DeleteModal from "../components/DeleteModal";

const CONTINENTS = [
  "All",
  "Asia",
  "Europe",
  "North America",
  "South America",
  "Africa",
  "Oceania",
];

export default function Home() {

  const [destinations, setDestinations] = useState([]);

  const [tab, setTab] = useState("list");

  const [continent, setContinent] = useState("All");

  const [status, setStatus] = useState("all");

  const [deleteId, setDeleteId] = useState(null);

  const loadData = async () => {
    try {
      const res = await getDestinations();
      setDestinations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = useMemo(() => {
    return destinations.filter((d) => {

      if (continent !== "All" && d.continent !== continent)
        return false;

      if (status === "visited" && !d.visited)
        return false;

      if (status === "pending" && d.visited)
        return false;

      return true;
    });

  }, [destinations, continent, status]);

  const stats = useMemo(() => {

    return {

      total: destinations.length,

      visited: destinations.filter(d=>d.visited).length,

      pending: destinations.filter(d=>!d.visited).length,

      continents: [...new Set(destinations.filter(d=>d.visited).map(d=>d.continent))].length

    }

  },[destinations]);

  const progress =
    stats.total === 0
      ? 0
      : Math.round((stats.visited / stats.total) * 100);

  const handleAdd = async (data) => {

    await addDestination(data);

    loadData();

    setTab("list");

  };

  const handleVisited = async (id) => {

    await toggleVisited(id);

    loadData();

  };

  const handleDelete = async () => {

    await deleteDestination(deleteId);

    setDeleteId(null);

    loadData();

  };

  return (

    <div>

      <Header
        stats={stats}
        progress={progress}
        tab={tab}
        setTab={setTab}
      />

      <div className="container">

        {tab === "add" ? (

          <AddDestination addDestination={handleAdd} />

        ) : (

          <>

            <Filter

              continent={continent}
              setContinent={setContinent}

              status={status}
              setStatus={setStatus}

              continents={CONTINENTS}

            />

            {filtered.length === 0 ? (

              <div className="empty">

                <h2>No Destinations Found</h2>

              </div>

            ) : (

              filtered.map((item) => (

                <DestinationCard

                  key={item._id}

                  destination={item}

                  toggleVisited={handleVisited}

                  deleteItem={setDeleteId}

                />

              ))

            )}

          </>

        )}

      </div>

      {deleteId && (

        <DeleteModal

          cancel={() => setDeleteId(null)}

          remove={handleDelete}

        />

      )}

    </div>

  );

}