import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { registerUser, clearAuthError } from "../store/slices/authSlice.js";
import { User, Mail, KeyRound } from "lucide-react";
import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser({ name, email, password, role }));
    if (!result.error) {
      navigate("/");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold font-heading text-heading mb-1">Create an account</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            icon={User}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
          />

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
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />

          <div>
            <label className="block text-xs font-semibold text-heading mb-1.5">Account Role</label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => setRole("student")}
                className={`py-2 ${role === "student"
                  ? "bg-primary/10 border-primary text-primary hover:bg-primary/10"
                  : ""
                  }`}
              >
                Student
              </Button>
              <Button
                variant="outline"
                onClick={() => setRole("instructor")}
                className={`py-2 ${role === "instructor"
                  ? "bg-primary/10 border-primary text-primary hover:bg-primary/10"
                  : ""
                  }`}
              >
                Instructor
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full mt-2"
          >
            {loading ? "Creating account...." : "Register"}
          </Button>
        </form>

        <p className="text-center text-xs text-body mt-6">
          Already have an account?
          <Link to="/login" className="ml-1 text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
