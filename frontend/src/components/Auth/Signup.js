import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";

import { signup } from "../../api/auth"; // ✅ central auth API

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("❌ All fields are required");
      return;
    }

    setLoading(true);
    try {
      await signup(name, email, password); // ✅ token stored internally
      navigate("/dashboard");
    } catch (error) {
      alert(error.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSignup = (provider) => {
    window.location.href = `http://localhost:5000/api/auth/${provider}`;
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <Card className="w-full max-w-md p-6 shadow-xl bg-white rounded-lg">
        <div className="flex justify-center mb-4">
          <img src="/logo.png" alt="Resumify Logo" className="h-14" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800">
          Sign Up
        </h2>

        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            <div className="relative">
              <Label>Password</Label>
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Button
              onClick={handleSignup}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={loading}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </Button>

            <div className="flex flex-col gap-2 mt-4">
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => handleOAuthSignup("google")}
              >
                <FaGoogle /> Sign Up with Google
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => handleOAuthSignup("github")}
              >
                <FaGithub /> Sign Up with GitHub
              </Button>
            </div>

            <div className="text-center mt-4">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-500 hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
