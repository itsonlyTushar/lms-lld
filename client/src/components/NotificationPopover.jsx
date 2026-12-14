import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bell, CheckCircle2, BookOpen, Award } from "lucide-react";
import { fetchNotifications, markAllAsRead } from "../store/slices/notificationSlice.js";
import { Button } from "./ui/Button.jsx";

export function NotificationPopover() {
  const dispatch = useDispatch();
  const { items: notifications } = useSelector((state) => state.notifications);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // ON LOAD WILL FETCH NOTIFICATIONS 
  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // GET UNREAD COUNT OF NOTIFICATIONS 
  const unreadCount = notifications.filter((n) => !n.read).length;

  // FIRING THE TOGGLE FUNCION UPON DIALOG CLICKCS 
  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen && unreadCount > 0) {
      dispatch(markAllAsRead());
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "grade.posted":
        return <Award className="w-4 h-4 text-primary" />;
      case "course.enrolled":
        return <BookOpen className="w-4 h-4 text-emerald-600" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <Button
        variant="ghost"
        onClick={handleToggle}
        className="relative p-2 rounded-lg hover:bg-gray-100 text-body hover:text-heading"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-surface" />
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-surface rounded-xl shadow-lg border border-gray-100 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-heading mb-0">Notifications</h4>
            <span className="text-xs text-body">{notifications.length} total</span>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
            {notifications.length === 0 ? (
              <div className="py-6 text-center text-xs text-body">
                No notifications yet
              </div>
            ) : (
              notifications.slice(0, 10).map((item) => (
                <div key={item.id} className="p-3 hover:bg-background flex gap-3 text-left">
                  <div className="mt-0.5">{getIcon(item.type)}</div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-heading mb-0.5">{item.title}</p>
                    <p className="text-xs text-body mb-1">{item.message}</p>
                    <span className="text-[10px] text-gray-400">
                      {new Date(item.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
