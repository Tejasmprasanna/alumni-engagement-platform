import { Routes, Route, Navigate } from "react-router-dom";
import StudentDashboard from "../pages/StudentDashboard";
import Profile from "../pages/Profile";
import Opportunities from "../pages/Opportunities";
import Mentorship from "../pages/Mentorship";
import Referrals from "../pages/Referrals";
import InterviewExperiences from "../pages/InterviewExperiences";
import Guidance from "../pages/Guidance";
import SubmitExperience from "../pages/SubmitExperience";

export default function StudentRoutes() {
    return (
        <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="opportunities" element={<Opportunities />} />
            <Route path="mentorship" element={<Mentorship />} />
            <Route path="referrals" element={<Referrals />} />
            <Route path="interviews" element={<InterviewExperiences />} />
            <Route path="guidance" element={<Guidance />} />
            <Route path="submit-interview" element={<SubmitExperience />} />
        </Routes>
    );
}
