import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchCourseById,
  enrollInCourse,
  clearCourseActionState
} from "../store/slices/courseSlice.js";
import { fetchAssignments } from "../store/slices/assignmentSlice.js";
import { FileText, CheckCircle, Clock, PlusCircle } from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import { EnrollConfirmDialog } from "../components/EnrollConfirmDialog.jsx";
import { Card } from "../components/ui/Card.jsx";

export function CourseDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  const { currentCourse, loading, error, actionSuccess } = useSelector((state) => state.courses);
  const { items: assignments } = useSelector((state) => state.assignments);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCourseById(id));
    dispatch(fetchAssignments(id));
  }, [dispatch, id]);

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

  const isEnrolled = currentCourse?.enrolledStudentIds?.includes(user?.id);
  const isOwner =
    user?.role === "instructor" && String(currentCourse?.instructorId) === String(user?.id);

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      await dispatch(enrollInCourse(id));
      await dispatch(fetchCourseById(id));
      setConfirmOpen(false);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading || !currentCourse) {
    return <div className="py-20 text-center text-body text-sm">Loading course details...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Card className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md bg-background text-heading">
            <FileText className="w-4 h-4" />
            Reading Course
          </span>

          <div className="flex items-center gap-2">
            {isOwner && (
              <Link
                to={`/courses/${id}/assignments/new`}
                className="text-xs font-semibold text-white bg-primary hover:opacity-90 px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition no-underline"
              >
                <PlusCircle className="w-3.5 h-3.5" /> Add Assignment
              </Link>
            )}

            {user?.role === "student" && !isEnrolled && (
              <Button
                onClick={() => setConfirmOpen(true)}
                className="text-xs px-5 py-2"
              >
                Enroll Now
              </Button>
            )}

            {isEnrolled && (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Enrolled
              </span>
            )}
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold font-heading text-heading mb-3">
          {currentCourse.title}
        </h1>
        <p className="text-body text-sm leading-relaxed mb-6">
          {currentCourse.description || "Comprehensive syllabus and hands-on modules."}
        </p>

        <div className="flex flex-wrap gap-6 text-xs text-body border-t border-gray-100 pt-4">
          <div>
            <span className="font-semibold text-heading">{currentCourse.modules?.length || 0}</span> Modules
          </div>
          <div>
            <span className="font-semibold text-heading">{currentCourse.enrolledStudentIds?.length || 0}</span> Enrolled Students
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card padding="md">
            <h3 className="text-lg font-heading font-semibold text-heading mb-4">Curriculum Modules</h3>
            {currentCourse.modules?.length === 0 ? (
              <p className="text-xs text-body">No modules defined yet.</p>
            ) : (
              <div className="divide-y divide-gray-100">
                {currentCourse.modules?.map((module, index) => (
                  <div key={index} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-md bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-heading mb-1">{module.title}</h4>
                        {module.content && <p className="text-xs text-body leading-relaxed whitespace-pre-line">{module.content}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div>
          <Card padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-heading font-semibold text-heading mb-0">Assignments</h3>
              <span className="text-xs text-body">{assignments.length} total</span>
            </div>

            {assignments.length === 0 ? (
              <div className="py-6 text-center text-xs text-body">
                No assignments posted for this course.
              </div>
            ) : (
              <div className="space-y-3">
                {assignments.map((assignment) => (
                  <Link
                    key={assignment.id}
                    to={`/assignments/${assignment.id}`}
                    className="block p-3.5 rounded-xl border border-gray-100 hover:border-primary/40 hover:bg-background transition no-underline"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-background capitalize text-heading">
                        {assignment.type}
                      </span>
                      <span className="text-xs text-body font-medium">{assignment.maxScore} marks</span>
                    </div>

                    <h4 className="text-sm font-semibold text-heading mb-1">{assignment.title}</h4>

                    {assignment.dueAt && (
                      <div className="flex items-center gap-1 text-[11px] text-body">
                        <Clock className="w-3 h-3" />
                        Due {new Date(assignment.dueAt).toLocaleDateString()}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      <EnrollConfirmDialog
        course={currentCourse}
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleEnroll}
        loading={enrolling}
      />
    </div>
  );
}
