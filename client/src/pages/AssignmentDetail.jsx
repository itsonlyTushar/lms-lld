import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchAssignmentById } from "../store/slices/assignmentSlice.js";
import {
  submitAssignment,
  fetchSubmissionsByAssignment,
  gradeSubmission,
  clearSubmissionState
} from "../store/slices/submissionSlice.js";
import { Clock, Send, ArrowLeft } from "lucide-react";
import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export function AssignmentDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { currentAssignment, loading: assignmentLoading } = useSelector((state) => state.assignments);
  const { items: submissions, loading: submissionLoading, submitSuccess, gradeSuccess, error } = useSelector(
    (state) => state.submissions
  );
  const { user } = useSelector((state) => state.auth);

  const [answers, setAnswers] = useState({});
  const [essayText, setEssayText] = useState("");
  const [manualScores, setManualScores] = useState({});

  useEffect(() => {
    dispatch(fetchAssignmentById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (user?.role === "instructor") {
      dispatch(fetchSubmissionsByAssignment(id));
    }
  }, [dispatch, id, user]);

  useEffect(() => {
    if (submitSuccess) {
      toast.success("Submission received successfully!");
      dispatch(clearSubmissionState());
    }
    if (gradeSuccess) {
      toast.success("Grade posted and student notified.");
      dispatch(clearSubmissionState());
    }
    if (error) {
      toast.error(error);
      dispatch(clearSubmissionState());
    }
  }, [submitSuccess, gradeSuccess, error, dispatch]);


  const handleQuizAnswer = (questionText, value) => {
    setAnswers({ ...answers, [questionText]: value });
  };

  // FORMAT QUIZ OR ESSAY ANSWERS AND SUBMIT ASSIGNMENT TO BACKEND
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    const formattedAnswers =
      currentAssignment.type === "essay"
        ? [{ questionText: "Essay", value: essayText }]
        : Object.entries(answers).map(([questionText, value]) => ({
            questionText,
            value
          }));

    await dispatch(submitAssignment({ assignmentId: id, data: { answers: formattedAnswers } }));
  };

  // GRADE SUBMISSION AND REFRESH ASSIGNMENT SUBMISSIONS LIST
  const handleGradeSubmit = async (submissionId) => {
    const score =
      currentAssignment.type === "essay" ? manualScores[submissionId] : undefined;
    await dispatch(gradeSubmission({ id: submissionId, score }));
    dispatch(fetchSubmissionsByAssignment(id));
  };

  if (assignmentLoading || !currentAssignment) {
    return <div className="py-20 text-center text-body text-sm">Loading assignment...</div>;
  }

  const isStaff = user?.role === "instructor";
  const isEssay = currentAssignment.type === "essay";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to={`/courses/${currentAssignment.courseId}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-body hover:text-primary mb-6 transition no-underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Course
      </Link>

      <Card className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-background text-heading capitalize">
            {isEssay ? "Essay Assignment" : "Quiz Assignment"}
          </span>
          <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
            Max {currentAssignment.maxScore} Marks
          </span>
        </div>

        <h1 className="text-2xl font-bold font-heading text-heading mb-2">{currentAssignment.title}</h1>

        {currentAssignment.dueAt && (
          <div className="flex items-center gap-1.5 text-xs text-body mb-4">
            <Clock className="w-3.5 h-3.5" />
            Due by {new Date(currentAssignment.dueAt).toLocaleString()}
          </div>
        )}

        {isEssay && currentAssignment.instructions && (
          <p className="text-sm text-body whitespace-pre-line mt-3 pt-3 border-t border-gray-100">
            {currentAssignment.instructions}
          </p>
        )}
      </Card>

      {!isStaff && (
        <Card>
          <h2 className="text-lg font-heading font-semibold text-heading mb-4">Your Submission</h2>

          <form onSubmit={handleStudentSubmit} className="space-y-6">
            {isEssay ? (
              <div>
                <label className="block text-xs font-semibold text-heading mb-2">
                  Essay Response
                </label>
                <textarea
                  required
                  rows={8}
                  placeholder="Write your essay response here..."
                  value={essayText}
                  onChange={(e) => setEssayText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-background text-sm text-heading placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                />
              </div>
            ) : (
              <div className="space-y-6">
                {currentAssignment.questions?.map((q, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-background border border-gray-100 space-y-2">
                    <p className="text-sm font-semibold text-heading">
                      {idx + 1}. {q.text}
                      <span className="ml-1 text-xs font-normal text-body">({q.points} marks)</span>
                    </p>
                    <Input
                      variant="surface"
                      type="text"
                      required
                      placeholder="Type your answer here..."
                      value={answers[q.text] || ""}
                      onChange={(e) => handleQuizAnswer(q.text, e.target.value)}
                      className="px-3.5"
                    />
                  </div>
                ))}
              </div>
            )}

            <Button
              type="submit"
              disabled={submissionLoading}
              className="px-6 gap-2"
            >
              <Send className="w-4 h-4" />
              {submissionLoading ? "Submitting..." : "Submit Assignment"}
            </Button>
          </form>
        </Card>
      )}

      {isStaff && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-semibold text-heading">Student Submissions</h2>
            <span className="text-xs text-body">{submissions.length} received</span>
          </div>

          {submissions.length === 0 ? (
            <div className="py-12 text-center text-body text-xs">No submissions received yet.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {submissions.map((sub) => (
                <div key={sub.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-heading font-mono">
                        Student #{sub.studentId?.slice(-6) || "ID"}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${sub.status === "graded"
                          ? "bg-emerald-50 text-emerald-700"
                          : sub.status === "late"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-blue-50 text-blue-700"
                          }`}
                      >
                        {sub.status}
                      </span>
                    </div>

                    <div className="text-xs text-body space-y-1">
                      {sub.answers?.map((ans, aIdx) => (
                        <div key={aIdx}>
                          <span className="font-medium text-heading">{ans.questionText}:</span> {ans.value}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {sub.status === "graded" ? (
                      <div className="text-right">
                        <span className="text-xs text-body">Score:</span>
                        <div className="text-base font-bold text-heading">
                          {sub.score} / {currentAssignment.maxScore}
                        </div>
                      </div>
                    ) : isEssay ? (
                      <div className="flex items-center gap-2">
                        <Input
                          variant="surface"
                          type="number"
                          min={0}
                          max={currentAssignment.maxScore}
                          placeholder={`0-${currentAssignment.maxScore}`}
                          value={manualScores[sub.id] ?? ""}
                          onChange={(e) =>
                            setManualScores({ ...manualScores, [sub.id]: e.target.value })
                          }
                          className="w-24"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleGradeSubmit(sub.id)}
                        >
                          Grade
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleGradeSubmit(sub.id)}
                      >
                        Auto-Grade
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
