import { useState, useEffect } from "react";
import { getMyReferralRequests, respondToReferral, requestReferral } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import axios from "axios";

export default function Referrals() {
    const { user, token } = useAuth();
    const [requests, setRequests] = useState([]);
    const [alumni, setAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedAlumnus, setSelectedAlumnus] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (user?.role === "alumni") {
                const res = await getMyReferralRequests(token); // Original: getMyReferralRequests(token)
                setRequests(res.data); // Original: setRequests(data)
            } else if (user?.role === "student") {
                // Fetch verified alumni to request referral
                const res = await axios.get("http://localhost:5000/api/users/alumni", {
                    headers: { Authorization: token }
                });
                // Filter only verified alumni
                setAlumni(res.data.filter(a => a.isVerifiedAlumni));
            }
        } catch (err) {
            toast.error("Failed to fetch data");
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, status) => {
        try {
            await respondToReferral(id, status, token);
            toast.success(`Request ${status}`);
            setRequests(requests.filter(r => r._id !== id));
        } catch (err) {
            toast.error("Action failed");
        }
    };

    const handleRequest = async () => {
        try {
            const res = await requestReferral(selectedAlumnus._id, message, token);
            toast.success(res.message);
            setShowModal(false);
            setMessage("");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to send request");
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="p-8 max-w-6xl mx-auto space-y-10">
            <h1 className="text-3xl font-bold border-b pb-4">Referral Request System</h1>

            {user?.role === "alumni" ? (
                <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
                    <h2 className="text-xl font-bold mb-6">Incoming Referral Requests</h2>
                    {requests.length === 0 ? (
                        <p className="text-gray-500 text-center py-10">No requests received yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {requests.map((req) => (
                                <div key={req._id} className="p-5 border dark:border-gray-800 rounded-xl hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="font-bold text-lg">{req.studentId.name}</p>
                                            <p className="text-sm text-gray-500">{req.studentId.department} | Class of {req.studentId.graduationYear}</p>
                                        </div>
                                        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase">Pending</span>
                                    </div>
                                    <p className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg italic text-gray-700 dark:text-gray-300 mb-6">
                                        "{req.message}"
                                    </p>
                                    <div className="flex gap-3">
                                        <button onClick={() => handleAction(req._id, "accepted")} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">Accept</button>
                                        <button onClick={() => handleAction(req._id, "guidance")} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Provide Guidance</button>
                                        <button onClick={() => handleAction(req._id, "rejected")} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">Reject</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            ) : (
                <section>
                    <h2 className="text-xl font-bold mb-6">Available Alumni for Referral</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {alumni.map((alumnus) => (
                            <div key={alumnus._id} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border dark:border-gray-800 shadow-sm hover:shadow-lg transition-all">
                                <p className="font-bold text-lg mb-1">{alumnus.name}</p>
                                <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">{alumnus.company}</p>
                                <p className="text-sm text-gray-500 mb-4">{alumnus.designation || alumnus.jobTitle}</p>
                                <button
                                    onClick={() => { setSelectedAlumnus(alumnus); setShowModal(true); }}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors font-semibold"
                                >
                                    Ask for Referral
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl max-w-md w-full shadow-2xl">
                        <h2 className="text-xl font-bold mb-2">Request Referral</h2>
                        <p className="text-gray-500 mb-6 font-medium">Sending to <span className="text-blue-600">{selectedAlumnus.name}</span></p>
                        <textarea
                            className="w-full p-4 border dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-gray-800 mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
                            rows="4"
                            placeholder="Briefly explain why you are interested in this company..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                        <div className="flex gap-4">
                            <button onClick={handleRequest} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold">Send Request</button>
                            <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-bold">Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
