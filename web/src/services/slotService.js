import { api } from "./api.js";

const resource = "/slots/";

export const getSlots = async () => (await api.get(resource)).data;
export const getAvailableSlots = async () =>
  (await api.get(`${resource}available`)).data;
export const createSlot = async (slot) => (await api.post(resource, slot)).data;
export const updateSlot = async (id, slot) =>
  (await api.put(`${resource}${encodeURIComponent(id)}`, slot)).data;
export const deleteSlot = async (id) =>
  (await api.delete(`${resource}${encodeURIComponent(id)}`)).data;
