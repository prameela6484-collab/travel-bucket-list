import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Get all destinations
export const getDestinations = () =>
    API.get("/destinations");

// Add destination
export const addDestination = (data) =>
    API.post("/destinations", data);

// Update destination
export const updateDestination = (id, data) =>
    API.put(`/destinations/${id}`, data);

// Delete destination
export const deleteDestination = (id) =>
    API.delete(`/destinations/${id}`);

// Toggle visited
export const toggleVisited = (id) =>
    API.patch(`/destinations/${id}/visited`);