import { API_BASE_URL } from "./apiConfig";

// Fetch farm data from the backend
export async function getFarmData(endpoint) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error("Unable to fetch farm data.");
    }

    return await response.json();
  } catch (error) {
    console.error("Farm API Error:", error);
    throw error;
  }
}