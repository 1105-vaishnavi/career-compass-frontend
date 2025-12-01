import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export const analyzeJobResume = (job_description: string, resume_text: string) => {
  return axios.post(`${API_BASE_URL}/analyze/`, {
    job_description,
    resume_text,
  });
};

export const askCareerQuestion = (question: string) => {
  return axios.post(`${API_BASE_URL}/chat/`, { question });
};
