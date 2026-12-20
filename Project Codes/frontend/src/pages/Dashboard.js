import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Sun, Moon, LogOut, Edit3, UserCircle } from "lucide-react";

const EditProfileModal = ({
  updatedName,
  setUpdatedName,
  handleUpdateProfile,
  loading,
  onClose,
}) => (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-96 dark:bg-gray-900">
      <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Edit Profile</h3>
      <input
        type="text"
        value={updatedName}
        onChange={(e) => setUpdatedName(e.target.value)}
        className="w-full p-2 border rounded-md text-gray-900 dark:text-white dark:bg-gray-800"
      />
      <div className="flex justify-center gap-4 mt-4">
        <Button
          onClick={handleUpdateProfile}
          className="bg-blue-600 text-white"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </Button>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");
  const [showEditModal, setShowEditModal] = useState(false);
  const [updatedName, setUpdatedName] = useState("");
  const [loading, setLoading] = useState(false);

  // Toggle dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    let token = localStorage.getItem("token");
    const urlParams = new URLSearchParams(window.location.search);

    if (!token && urlParams.get("token")) {
      token = urlParams.get("token");
      localStorage.setItem("token", token);
      navigate("/dashboard");
    }

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setUpdatedName(data.user.name);
        } else {
          navigate("/login");
        }
      })
      .catch(() => navigate("/login"));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleUpdateProfile = async () => {
    const token = localStorage.getItem("token");
    if (!updatedName.trim()) return alert("Name cannot be empty");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/update-profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: updatedName }),
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        setShowEditModal(false);
      } else {
        alert("Failed to update profile");
      }
    } catch (err) {
      alert("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex flex-col items-center min-h-screen transition-all ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      <div className="w-full max-w-2xl p-6 rounded-lg shadow-xl bg-white dark:bg-gray-800">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Welcome to Resumify</h2>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => {
              setDarkMode(!darkMode);
              localStorage.setItem("darkMode", !darkMode);
            }}>
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              <LogOut size={20} /> Logout
            </Button>
          </div>
        </div>

        {user ? (
          <div className="mt-6 text-center">
            {user.picture ? (
              <img
                src={user.picture}
                alt="Profile"
                className="w-24 h-24 rounded-full mx-auto object-cover"
              />
            ) : (
              <UserCircle size={80} className="mx-auto text-gray-400 dark:text-gray-600" />
            )}

            <h3 className="text-xl font-semibold mt-3">Hello, {user.name} 👋</h3>
            <p className="text-gray-600 dark:text-gray-300">{user.email}</p>

            <Button className="mt-4" onClick={() => setShowEditModal(true)}>
              <Edit3 size={16} /> Edit Profile
            </Button>

            <div className="flex flex-col gap-4 mt-6">
              <Button onClick={() => navigate("/select-template")} className="w-full bg-blue-600 text-white">
                Build a New Resume
              </Button>
              <Button onClick={() => navigate("/view-resumes")} className="w-full bg-gray-500 hover:bg-gray-600 text-white">
                View My Resumes
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-center mt-6">Loading user data...</p>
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
