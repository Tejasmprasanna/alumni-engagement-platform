import { Routes, Route, Navigate } from "react-router-dom";
import AlumniDashboard from "../pages/AlumniDashboard";
import Profile from "../pages/Profile";
import Opportunities from "../pages/Opportunities";
import CreateOpportunity from "../pages/CreateOpportunity";
import Mentorship from "../pages/Mentorship";
import Referrals from "../pages/Referrals";
import InterviewExperiences from "../pages/InterviewExperiences";
import Guidance from "../pages/Guidance";
import SubmitExperience from "../pages/SubmitExperience";

export default function AlumniRoutes() {
    return (
        <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AlumniDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="opportunities" element={<Opportunities />} />
            <Route path="create-opportunity" element={<CreateOpportunity />} />
            <Route path="mentorship" element={<Mentorship />} />
            <Route path="referrals" element={<Referrals />} />
            <Route path="interviews" element={<InterviewExperiences />} />
            <Route path="guidance" element={<Guidance />} />
            <Route path="submit-interview" element={<SubmitExperience />} />
        </Routes>
    );
}
