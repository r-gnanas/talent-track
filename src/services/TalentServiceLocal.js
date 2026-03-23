// Mock API delay
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const STORAGE_KEY = "petRecords";

/* GET ALL RECORDS */
export const getAllRecords = async () => {
  await delay(300);
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

/* CREATE RECORD */
export const createRecord = async (record) => {
  await delay(300);

  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  existing.push(record);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

  return { success: true };
};

/* VIEW RECORD BY INDEX (S.No) */
export const getRecordById = async (id) => {
  await delay(200);

  const records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  return records[id];
};

/* UPDATE RECORD */
export const updateRecord = async (id, updatedData) => {
  await delay(300);

  const records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  records[id] = updatedData;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

  return { success: true };
};

/* DELETE RECORD */
export const deleteRecordById = async (id) => {
  await delay(300);

  const records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  records.splice(id, 1);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

  return { success: true };
};