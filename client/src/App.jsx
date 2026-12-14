import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "./store/slices/authSlice.js";
import { Navbar } from "./components/Navbar.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { Login } from "./pages/Login.jsx";
import { Register } from "./pages/Register.jsx";
import { CourseList } from "./pages/CourseList.jsx";
import { CourseDetail } from "./pages/CourseDetail.jsx";
import { CourseCreate } from "./pages/CourseCreate.jsx";
import { AssignmentDetail } from "./pages/AssignmentDetail.jsx";
import { AssignmentCreate } from "./pages/AssignmentCreate.jsx";

export function App() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, token]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<CourseList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses/:id" element={<CourseDetail />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/assignments/:id" element={<AssignmentDetail />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["instructor"]} />}>
            <Route path="/courses/new" element={<CourseCreate />} />
            <Route path="/courses/:courseId/assignments/new" element={<AssignmentCreate />} />
          </Route>
        </Routes>
      </main>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
