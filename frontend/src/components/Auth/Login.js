import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";

import { login } from "../../api/auth"; // ✅ USE CENTRAL AUTH API

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      alert("❌ Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      await login(email, password); // ✅ token stored internally
      navigate("/dashboard");
    } catch (error) {
      alert(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = (provider) => {
    window.location.href = `http://localhost:5000/api/auth/${provider}`;
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <Card className="w-full max-w-md p-6 shadow-xl bg-white rounded-lg">
        <div className="flex justify-center mb-4">
          <img src="/logo.png" alt="Resumify Logo" className="h-14" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800">
          Login
        </h2>

        <CardContent>
          <div className="space-y-4">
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
              onClick={handleLogin}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            <div className="flex flex-col gap-2 mt-4">
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => handleOAuthLogin("google")}
              >
                <FaGoogle /> Login with Google
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => handleOAuthLogin("github")}
              >
                <FaGithub /> Login with GitHub
              </Button>
            </div>

            <div className="text-center mt-4">
              <p className="text-gray-600">
                Don&apos;t have an account?{" "}
                <Link to="/signup" className="text-blue-500 hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
