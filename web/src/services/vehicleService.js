import { api } from "./api.js";

const resource = "/vehicle/";

export const getVehicles = async () => (await api.get(resource)).data;
export const getVehicle = async (id) =>
  (await api.get(`${resource}vehicle_id/`, { params: { vehicle_id: id } })).data;
export const createVehicle = async (vehicle) =>
  (await api.post(resource, vehicle)).data;
export const updateVehicle = async (id, vehicle) =>
  (await api.put(`${resource}${id}/`, vehicle)).data;
export const deleteVehicle = async (id) =>
  (await api.delete(`${resource}vehicle_id/`, { params: { vehicle_id: id } })).data;
