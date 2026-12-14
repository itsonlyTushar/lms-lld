import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchCourses, enrollInCourse, clearCourseActionState } from "../store/slices/courseSlice.js";
import { CourseCard } from "../components/CourseCard.jsx";
import { EnrollConfirmDialog } from "../components/EnrollConfirmDialog.jsx";
import { Card } from "../components/ui/Card.jsx";

export function CourseList() {
  const dispatch = useDispatch();
  const [confirmCourse, setConfirmCourse] = useState(null);
  const [enrolling, setEnrolling] = useState(false);

  const { items: courses, loading, error, actionSuccess } = useSelector((state) => state.courses);

  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  useEffect(() => {
    if (actionSuccess) {
      toast.success(actionSuccess);
      dispatch(clearCourseActionState());
    }
    if (error) {
      toast.error(error);
      dispatch(clearCourseActionState());
    }
  }, [actionSuccess, error, dispatch]);

  const handleEnroll = async () => {
    if (!user || !confirmCourse) return;
    setEnrolling(true);
    try {
      await dispatch(enrollInCourse(confirmCourse.id));
      await dispatch(fetchCourses());
      setConfirmCourse(null);
    } finally {
      setEnrolling(false);
    }
  };

  const isEnrolled = (course) => {
    if (!user) return false;
    return course.enrolledStudentIds?.includes(user.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Card className="mb-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold font-heading text-heading mb-2">
            Explore Courses
          </h1>
        </div>
      </Card>

      {loading ? (
        <div className="py-16 text-center text-body text-sm">Loading available courses...</div>
      ) : courses.length === 0 ? (
        <Card className="py-16 text-center">
          <p className="text-heading font-medium text-base mb-1">No courses yet</p>
          <p className="text-body text-sm">Courses published by instructors will appear here.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isEnrolled={isEnrolled(course)}
              onEnroll={() => setConfirmCourse(course)}
              isStudent={user?.role === "student"}
            />
          ))}
        </div>
      )}

      <EnrollConfirmDialog
        course={confirmCourse}
        open={Boolean(confirmCourse)}
        onClose={() => setConfirmCourse(null)}
        onConfirm={handleEnroll}
        loading={enrolling}
      />
    </div>
  );
}
