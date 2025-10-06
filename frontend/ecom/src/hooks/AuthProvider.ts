"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/useUserAuth";
import axios from "axios";

export default function AuthProvider() {
  const { setUser } = useAuthStore();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/dashboard", {
          withCredentials: true
        });
        setUser(res.data?.profile);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, [setUser]);

  return null;
}
