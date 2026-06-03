import axios from 'axios';

const baseUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5001/splunk-data';
const authHeader = 'Basic ' + btoa(
  `${process.env.REACT_APP_AUTH_USERNAME}:${process.env.REACT_APP_AUTH_PASSWORD}`
);

export const fetchData = async (query) => {
  try {
    const response = await axios.get(`${baseUrl}/query`, {
      params: { query },
      headers: { Authorization: authHeader },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};
