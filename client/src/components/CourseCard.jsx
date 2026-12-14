import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, FileText, Users, Check, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button.jsx";

export function CourseCard({ course, isEnrolled, onEnroll, isStudent }) {
  return (
    <div className="bg-surface rounded-xl border border-gray-100 p-6 flex flex-col justify-between hover:border-primary/30 hover:shadow-md transition">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-background text-heading">
            <FileText className="w-3.5 h-3.5" />
            Reading
          </span>
          {isEnrolled && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <Check className="w-3 h-3" /> Enrolled
            </span>
          )}
        </div>

        <h3 className="text-lg font-heading font-semibold text-heading mb-2 line-clamp-1">
          <Link to={`/courses/${course.id}`} className="hover:text-primary transition no-underline text-heading">
            {course.title}
          </Link>
        </h3>

        <p className="text-sm text-body line-clamp-2 mb-4">
          {course.description || "No description provided."}
        </p>
      </div>

      <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-3 text-xs text-body">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            {course.modules?.length || 0} modules
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Users className="w-3.5 h-3.5 shrink-0" />
            {course.enrolledStudentIds?.length || 0} students
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isStudent && !isEnrolled && (
            <Button
              size="sm"
              onClick={() => onEnroll(course.id)}
              className="font-medium"
            >
              Enroll
            </Button>
          )}
          <Link
            to={`/courses/${course.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline py-1.5 px-1 no-underline whitespace-nowrap"
          >
            Details <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
