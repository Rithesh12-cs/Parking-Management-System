import { api } from "./api.js";
import { toRows } from "../utils/data.js";

const resource = "/parking/";

export const getParkingRecords = async () => (await api.get(resource)).data;
export const getParkingRecord = async (id) =>
  (await api.get(`${resource}${id}`)).data;
export const getActiveParking = async () => {
  const records = await getParkingRecords();
  if (Array.isArray(records)) {
    return records.filter((record) => record?.status === "active");
  }
  if (records && typeof records === "object") {
    return Object.fromEntries(
      Object.entries(records).filter(([, record]) => record?.status === "active"),
    );
  }
  return toRows(records).filter((record) => record.status === "active");
};
