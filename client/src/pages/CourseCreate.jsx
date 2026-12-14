import { useDispatch, useSelector } from "react-redux";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createCourse, clearCourseActionState } from "../store/slices/courseSlice.js";
import { Plus, Trash2, BookPlus } from "lucide-react";
import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";

export function CourseCreate() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.courses);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [modules, setModules] = useState([{ title: "", content: "" }]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearCourseActionState());
    }
  }, [error, dispatch]);

  const handleAddModule = () => {
    setModules([...modules, { title: "", content: "" }]);
  };

  const handleRemoveModule = (index) => {
    setModules(modules.filter((_, i) => i !== index));
  };

  const handleModuleChange = (index, field, value) => {
    const updated = [...modules];
    updated[index][field] = value;
    setModules(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      description,
      modules: modules.filter((m) => m.title.trim() !== "")
    };

    const result = await dispatch(createCourse(payload));
    if (!result.error) {
      navigate(`/courses/${result.payload.id}`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <BookPlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-heading text-heading mb-0.5">Create a New Course</h2>
            <p className="text-xs text-body">Define course curriculum and reading modules</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Course Title"
            type="text"
            required
            placeholder="e.g. Scalable Backend Architecture"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div>
            <label className="block text-xs font-semibold text-heading mb-1.5">Course Description</label>
            <textarea
              rows={3}
              placeholder="Provide a clear overview of the curriculum and learning outcomes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-background border border-gray-200 rounded-xl text-sm text-heading placeholder:text-gray-400 focus:outline-none focus:border-primary transition resize-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-semibold text-heading">Course Modules</label>
              <Button
                variant="ghost"
                onClick={handleAddModule}
                className="text-xs font-semibold text-primary gap-1 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Module
              </Button>
            </div>

            <div className="space-y-3">
              {modules.map((mod, index) => (
                <div key={index} className="p-4 rounded-xl border border-gray-200 bg-background space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-body">Module #{index + 1}</span>
                    {modules.length > 1 && (
                      <Button
                        variant="ghost"
                        onClick={() => handleRemoveModule(index)}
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
                    placeholder="Module title"
                    value={mod.title}
                    onChange={(e) => handleModuleChange(index, "title", e.target.value)}
                  />
                  <textarea
                    rows={2}
                    placeholder="Module description or instructions..."
                    value={mod.content}
                    onChange={(e) => handleModuleChange(index, "content", e.target.value)}
                    className="w-full px-3 py-2 bg-surface border border-gray-200 rounded-lg text-sm text-heading placeholder:text-gray-400 focus:outline-none focus:border-primary transition resize-none"
                  />
                </div>
              ))}
            </div>
          </div>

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
              {loading ? "Publishing course..." : "Publish Course"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
