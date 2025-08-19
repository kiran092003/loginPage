import axios from "axios";

const API_URL="http://localhost:8000/api/v1";


export const login = async(data)=>{
    try {
        const response = await axios.post(`${API_URL}/login`,data, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          return response.data;
    } catch (error) {
        throw error;
    }
}

export const signup = async(data)=>{
    try {
        const response = await axios.post(`${API_URL}/signup`,data, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          return response.data;
    } catch (error) {
        throw error;
    }
}