'use client';
import axios from "axios";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/useUserAuth";
import Profile from "@/components/Profile";
import Address from "@/components/Address";

const Dashboard = () => {
    const { isAuthenticated, user } = useAuthStore();
    const [profile, setProfile] = useState<any>();
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("profile");
    const handleDashboardClick = (data) => {
        setActiveTab(data)
    }
    useEffect(() => {
        console.log("Auth Store Data:", user, isAuthenticated);
    }, [user, isAuthenticated]);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get("http://localhost:5000/dashboard", {
                    withCredentials: true
                });
                setProfile(res.data?.profile);
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) return <h2>Loading...</h2>;
    if (!profile) return <h2>No profile found</h2>;

    return (
        <div className="grid grid-cols-12 px-10 py-10">
            <div className="col-span-3 flex flex-col gap-5">
                <div
                    className="flex flex-col items-center shadow-lg border border-solid-grey w-50 cursor-pointer"
                    onClick={() => setActiveTab("profile")}
                >
                    <div className="p-4">
                        Profile
                    </div>
                </div>

                <div
                    className="flex flex-col items-center shadow-lg border border-solid-grey w-50 cursor-pointer"
                    onClick={() => setActiveTab("address")}
                >
                    <div className="p-4">
                        Address
                    </div>
                </div>

            </div>
            <div className="p-4 col-span-9 flex flex-col shadow-lg border border-solid-black">
                {activeTab === 'profile' && <Profile profile={profile}/>}
                {activeTab === 'address' && <Address />}
            </div>
        </div>
    );
};

export default Dashboard;
