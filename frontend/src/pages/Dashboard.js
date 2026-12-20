import React, { useEffect, useState, memo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Sun, Moon, LogOut, Edit3, UserCircle } from "lucide-react";

const API_BASE = "http://localhost:5000/api/auth";

/* ================= EDIT PROFILE MODAL ================= */
const EditProfileModal = memo(
  ({ updatedName, setUpdatedName, handleUpdateProfile, loading, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-96 rounded-lg bg-white p-6 text-center shadow-lg dark:bg-gray-900">
        <h3 className="mb-4 text-lg font-bold text-gray-800 dark:text-white">
          Edit Profile
        </h3>

        <input
          type="text"
          value={updatedName}
          onChange={(e) => setUpdatedName(e.target.value)}
          className="w-full rounded-md border p-2 text-gray-900 dark:bg-gray-800 dark:text-white"
        />

        <div className="mt-4 flex justify-center gap-4">
          <Button onClick={handleUpdateProfile} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
);

/* ================= DASHBOARD ================= */
const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );
  const [showEditModal, setShowEditModal] = useState(false);
  const [updatedName, setUpdatedName] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= DARK MODE ================= */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  /* ================= AUTH CHECK ================= */
  useEffect(() => {
    let token = localStorage.getItem("token");
    const params = new URLSearchParams(window.location.search);

    if (!token && params.get("token")) {
      token = params.get("token");
      localStorage.setItem("token", token);
      window.history.replaceState({}, "", "/dashboard");
    }

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${API_BASE}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setUpdatedName(data.user.name);
      })
      .catch(() => handleLogout());
  }, [navigate]);

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  /* ================= UPDATE PROFILE ================= */
  const handleUpdateProfile = async () => {
    if (!updatedName.trim()) {
      alert("Name cannot be empty");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_BASE}/update-profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: updatedName }),
      });

      if (!res.ok) throw new Error("Update failed");

      const data = await res.json();
      setUser(data.user);
      setShowEditModal(false);
    } catch {
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  /* ================= RENDER ================= */
  return (
    <div
      className={`flex min-h-screen flex-col items-center transition ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Welcome to Resumify</h2>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => setDarkMode((prev) => !prev)}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>

            <Button variant="destructive" onClick={handleLogout}>
              <LogOut size={18} /> Logout
            </Button>
          </div>
        </div>

        {user ? (
          <div className="mt-6 text-center">
            {user.picture ? (
              <img
                src={user.picture}
                alt="Profile"
                className="mx-auto h-24 w-24 rounded-full object-cover"
              />
            ) : (
              <UserCircle
                size={80}
                className="mx-auto text-gray-400 dark:text-gray-600"
              />
            )}

            <h3 className="mt-3 text-xl font-semibold">
              Hello, {user.name} 👋
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{user.email}</p>

            <Button className="mt-4" onClick={() => setShowEditModal(true)}>
              <Edit3 size={16} /> Edit Profile
            </Button>

            <div className="mt-6 flex flex-col gap-4">
              <Button
                className="w-full"
                onClick={() => navigate("/select-template")}
              >
                Build a New Resume
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate("/view-resumes")}
              >
                View My Resumes
              </Button>
            </div>
          </div>
        ) : (
          <p className="mt-6 text-center">Loading user data...</p>
        )}
      </div>

      {showEditModal && (
        <EditProfileModal
          updatedName={updatedName}
          setUpdatedName={setUpdatedName}
          handleUpdateProfile={handleUpdateProfile}
          loading={loading}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
