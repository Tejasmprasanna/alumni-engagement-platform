import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Interceptor to attach JWT
API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
        const { token } = JSON.parse(userInfo);
        if (token) {
            req.headers.Authorization = `Bearer ${token}`;
        }
    }
    return req;
});

// Auth
export const loginUser = (data) => API.post("/auth/login", data);
export const registerUser = (data) => API.post("/auth/register", data);

// Opportunities
export const getOpportunities = () => API.get("/opportunities");
export const applyOpportunity = (id) => API.post(`/opportunities/apply/${id}`);

// Admin
export const getPendingAlumni = () => API.get("/admin/pending-alumni");
export const verifyAlumni = (id, action) => API.patch(`/admin/verify-alumni/${id}`, { action });
export const getAdminAnalytics = () => API.get("/admin/analytics");
export const getAllUsers = () => API.get("/admin/users");

// Referrals
export const requestReferral = (alumniId, message) => API.post(`/referrals/request/${alumniId}`, { message });
export const getMyReferralRequests = () => API.get("/referrals/my-requests");
export const respondToReferral = (id, status) => API.patch(`/referrals/respond/${id}`, { status });

// Interviews
export const createInterview = (form) => API.post("/interviews/create", form);
export const getAllInterviews = () => API.get("/interviews/all");

// Guidance
export const createGuidance = (form) => API.post("/guidance/create", form);
export const getAllGuidance = () => API.get("/guidance/all");

export default API;
