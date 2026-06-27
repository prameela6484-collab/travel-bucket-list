import { useState } from "react";

const PRIORITIES = [
  { value: "dream", label: "Dream" },
  { value: "soon", label: "Going Soon" },
  { value: "someday", label: "Someday" },
];

const CONTINENTS = [
  "Asia",
  "Europe",
  "North America",
  "South America",
  "Africa",
  "Oceania",
];

export default function AddDestination({ addDestination }) {
  const [form, setForm] = useState({
    place: "",
    country: "",
    continent: "Asia",
    emoji: "🌍",
    vibe: "",
    priority: "dream",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handlePriority = (value) => {
    setForm({
      ...form,
      priority: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.place.trim() || !form.country.trim()) {
      alert("Place and Country are required.");
      return;
    }

    await addDestination(form);

    setForm({
      place: "",
      country: "",
      continent: "Asia",
      emoji: "🌍",
      vibe: "",
      priority: "dream",
    });
  };

  return (
    <div className="add-container">

      <h2>Add New Destination</h2>

      <form onSubmit={handleSubmit}>

        <label>Destination</label>

        <input
          type="text"
          name="place"
          placeholder="Santorini"
          value={form.place}
          onChange={handleChange}
        />

        <label>Country</label>

        <input
          type="text"
          name="country"
          placeholder="Greece"
          value={form.country}
          onChange={handleChange}
        />

        <label>Emoji</label>

        <input
          type="text"
          name="emoji"
          value={form.emoji}
          onChange={handleChange}
        />

        <label>Continent</label>

        <select
          name="continent"
          value={form.continent}
          onChange={handleChange}
        >
          {CONTINENTS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <label>Why do you want to visit?</label>

        <input
          type="text"
          name="vibe"
          placeholder="Beautiful beaches..."
          value={form.vibe}
          onChange={handleChange}
        />

        <label>Priority</label>

        <div className="priority-buttons">

          {PRIORITIES.map((item) => (

            <button
              type="button"
              key={item.value}
              className={
                form.priority === item.value ? "selected" : ""
              }
              onClick={() => handlePriority(item.value)}
            >
              {item.label}
            </button>

          ))}

        </div>

        <button
          type="submit"
          className="submit-btn"
        >
          Add Destination ✈
        </button>

      </form>

    </div>
  );
}