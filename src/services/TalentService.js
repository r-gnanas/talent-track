import { staffingApi } from "./api";

const ENDPOINTS = {
  GET_ALL: "/findAllCandidates",
  CREATE: "/createCandidate",
  GET_BY_ID: `/findCandidate`,
  UPDATE: "/updateCandidate",
  DELETE: `/deleteCandidate`,
  GET_STATUS_COUNT: "/getStatusCount",
};

export const getAllCandidates = async () => {
  try {
    const { data } = await staffingApi.get(ENDPOINTS.GET_ALL);
    return data.data;
  } catch (error) {
    console.error("[TalentService] Failed to fetch candidates:", error.message);
    throw error;
  }
};

export const createCandidate = async (record, file) => {
  try {
    const formData = new FormData();
    console.log("Creating candidate with data:", record, "and file:", file);
    //formData.append("candidate", JSON.stringify(record));
    formData.append(
      "candidate",
      new Blob([JSON.stringify(record)], { type: "application/json" }),
      "candidate.json"   // ← add filename here
    );
    if (file) {
      formData.append("resume", file);
    }
    console.log("FormData entries:", formData.get("candidate"), formData.get("resume"));

    const { data } = await staffingApi.post(ENDPOINTS.CREATE, formData);
    
    return data;
  } catch (error) {
    console.error("[TalentService] Failed to create candidate:", error.message);
    throw error;
  }
};

export const getCandidateById = async (id) => {
  try {
    const { data } = await staffingApi.get(ENDPOINTS.GET_BY_ID(id),
      { params: { emailId: id } });
    return data;
  } catch (error) {
    console.error(`[TalentService] Failed to fetch candidate ${id}:`, error.message);
    throw error;
  }
};

export const updateCandidate = async (id, updatedData, file) => {
  try {
    const formData = new FormData();
    //formData.append("candidate", JSON.stringify(updatedData));
    formData.append(
      "candidate",
      new Blob([JSON.stringify(updatedData)], { type: "application/json" })
    );
    if (file) {
      formData.append("resume", file);
    }

    const { data } = await staffingApi.put(ENDPOINTS.UPDATE, formData);
    return data;
  } catch (error) {
    console.error(`[TalentService] Failed to update candidate ${id}:`, error.message);
    throw error;
  }
};

export const deleteCandidateById = async (emailId) => {
  try {
    const { data } = await staffingApi.delete(ENDPOINTS.DELETE, {
      params: { emailId : emailId }
    });
    return data;
  } catch (error) {
    console.error(`[TalentService] Failed to delete candidate ${emailId}:`, error.message);
    throw error;
  }
};

export const getStatusCount = async () => {
  try {
    const { data } = await staffingApi.get(ENDPOINTS.GET_STATUS_COUNT);
    return data.data;
    } catch (error) {
    console.error("[TalentService] Failed to fetch status count:", error.message);
    throw error;
  }
};