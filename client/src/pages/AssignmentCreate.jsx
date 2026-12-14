import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { createAssignment, clearAssignmentActionState } from "../store/slices/assignmentSlice.js";
import { ArrowLeft, Plus, Trash2, FilePlus } from "lucide-react";
import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export function AssignmentCreate() {
  const { courseId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.assignments);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("quiz");
  const [instructions, setInstructions] = useState("");
  const [maxScore, setMaxScore] = useState(100);
  const [dueAt, setDueAt] = useState("");
  const [questions, setQuestions] = useState([
    { text: "", correctAnswer: "", points: 5 }
  ]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAssignmentActionState());
    }
  }, [error, dispatch]);

  const handleAddQuestion = () => {
    setQuestions([...questions, { text: "", correctAnswer: "", points: 5 }]);
  };

  const handleRemoveQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = field === "points" ? Number(value) : value;
    setQuestions(updated);
  };

  const quizTotalMarks = questions.reduce(
    (sum, q) => sum + (q.text.trim() !== "" ? Number(q.points) || 0 : 0),
    0
  );

  // SEND REQUEST AND SUBMIT THE QUESTION 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const filteredQuestions =
      type === "quiz" ? questions.filter((q) => q.text.trim() !== "") : [];
    const data = {
      title,
      type,
      instructions: type === "essay" ? instructions : "",
      maxScore: type === "quiz" ? quizTotalMarks : Number(maxScore),
      dueAt: dueAt ? new Date(dueAt).toISOString() : null,
      questions: filteredQuestions
    };

    const result = await dispatch(createAssignment({ courseId, data }));
    if (!result.error) {
      navigate(`/courses/${courseId}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to={`/courses/${courseId}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-body hover:text-primary mb-6 transition no-underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Course
      </Link>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <FilePlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-heading text-heading mb-0.5">Create Assignment</h2>
            <p className="text-xs text-body">
              {type === "essay" ? "Add a manually graded essay to the course" : "Add an auto-graded quiz to the course"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-heading mb-1.5">Assignment Type</label>
            <div className="grid grid-cols-2 gap-2">
              {["quiz", "essay"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setType(option)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border capitalize transition ${
                    type === option
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-gray-200 bg-background text-body hover:text-heading"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Assignment Title"
            type="text"
            required
            placeholder={type === "essay" ? "e.g. Software Architecture Essay" : "e.g. ChatGPT Basics Quiz"}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {type === "essay" ? (
            <Input
              label="Max Score (Marks)"
              type="number"
              min={1}
              required
              value={maxScore}
              onChange={(e) => setMaxScore(e.target.value)}
            />
          ) : (
            <Input
              label="Max Score (Total Question Marks)"
              type="number"
              readOnly
              value={quizTotalMarks}
              className="opacity-75 cursor-not-allowed"
            />
          )}

          <Input
            label="Due Date (Optional)"
            type="datetime-local"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
          />

          {type === "essay" ? (
            <div>
              <label className="block text-xs font-semibold text-heading mb-1.5">
                Essay Prompt / Instructions
              </label>
              <textarea
                required
                rows={5}
                placeholder="Describe the essay topic, expectations, and grading criteria..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-background text-sm text-heading placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-heading">Quiz Questions</label>
                <Button
                  variant="ghost"
                  onClick={handleAddQuestion}
                  className="text-xs font-semibold text-primary gap-1 hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Question
                </Button>
              </div>

              <div className="space-y-3">
                {questions.map((q, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-gray-200 bg-background space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-body">Question #{idx + 1}</span>
                      {questions.length > 1 && (
                        <Button
                          variant="ghost"
                          onClick={() => handleRemoveQuestion(idx)}
                          className="text-gray-400 hover:text-danger text-xs"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <Input
                      variant="surface"
                      type="text"
                      required
                      placeholder="Question prompt"
                      value={q.text}
                      onChange={(e) => handleQuestionChange(idx, "text", e.target.value)}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        variant="surface"
                        type="text"
                        required
                        placeholder="Correct Answer"
                        value={q.correctAnswer}
                        onChange={(e) => handleQuestionChange(idx, "correctAnswer", e.target.value)}
                      />
                      <Input
                        variant="surface"
                        type="number"
                        min={1}
                        required
                        placeholder="Marks"
                        value={q.points}
                        onChange={(e) => handleQuestionChange(idx, "points", e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="px-4 py-2 text-sm font-semibold text-body hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="px-6"
            >
              {loading ? "Creating..." : "Save Assignment"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
