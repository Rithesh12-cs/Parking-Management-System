import { api } from "./api.js";

const resource = "/payments/";

export const getPayments = async () => (await api.get(resource)).data;
export const getPayment = async (id) =>
  (await api.get(`${resource}${id}`)).data;
