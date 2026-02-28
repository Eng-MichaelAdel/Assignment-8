import { getDB } from "../db.connection.js";

export const createLogsCappedModel = async () => {
  const db = getDB();
  return await db.createCollection("logs", { capped: true, size: 1024 * 1024});
};
