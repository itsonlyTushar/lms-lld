import { Link, useNavigate } from "react-router-dom";
import { Input } from "../components/ui/Input.jsx";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, clearAuthError } from "../store/slices/authSlice.js";
import { KeyRound, Mail } from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (!result.error) {
      navigate("/");
    }
  };

  // QUICKLY FILL THE FORM WITH DEMO CREDENTIALS 
  const handleQuickFill = (demoEmail) => {
    dispatch(clearAuthError());
    setEmail(demoEmail);
    setPassword("password123");
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold font-heading text-heading mb-1">Welcome back</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email address"
            icon={Mail}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
          />

          <Input
            label="Password"
            icon={KeyRound}
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleQuickFill("student@lms.dev")}
              className="py-1.5 px-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium"
            >
              Student
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleQuickFill("instructor@lms.dev")}
              className="py-1.5 px-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium"
            >
              Instructor
            </Button>
          </div>
        </div>

        <p className="text-center text-xs text-body mt-6">
          Don't have an account?
          <Link to="/register" className="ml-1 text-primary font-medium hover:underline">
            Register here
          </Link>
        </p>
      </Card>
    </div>
  );
}
