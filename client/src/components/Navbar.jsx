import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LogOut, PlusCircle } from "lucide-react";
import { logout } from "../store/slices/authSlice.js";
import { NotificationPopover } from "./NotificationPopover.jsx";
import { Button } from "./ui/Button.jsx";
import { Dialog } from "./ui/Dialog.jsx";

export function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  // LOGOUT FUNCTION WILL UPDATE THE REDUX STATE 
  const handleLogout = () => {
    setConfirmLogoutOpen(false);
    dispatch(logout());
    navigate("/login");
  };

  // ROLE CHAIN CHECKING HERE 
  const isStaff = user?.role === "instructor";

  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case "instructor":
        return "bg-indigo-100 text-indigo-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <>
      <header className="bg-surface border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <span className="font-heading font-bold text-lg text-heading tracking-tight">
              Skillio
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-heading hover:text-primary transition no-underline">
              Courses
            </Link>
            {isStaff && (
              <>
                <Link
                  to="/courses/new"
                  className="text-sm font-medium text-body hover:text-primary flex items-center gap-1.5 transition no-underline"
                >
                  <PlusCircle className="w-4 h-4" />
                  New Course
                </Link>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <NotificationPopover />

              <div className="h-6 w-px bg-gray-200 mx-1" />

              <div className="flex items-center gap-2.5">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-semibold text-heading leading-tight">{user.name}</div>
                  <span
                    className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${getRoleBadgeStyle(
                      user.role
                    )}`}
                  >
                    {user.role}
                  </span>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => setConfirmLogoutOpen(true)}
                  className="p-2 rounded-lg hover:bg-gray-100 text-body hover:text-danger"
                  title="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium text-heading hover:text-primary px-3 py-1.5 rounded-lg hover:bg-gray-100 transition no-underline"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium text-white bg-primary hover:opacity-90 px-4 py-2 rounded-lg transition shadow-sm no-underline"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
      </header>

      <Dialog
        open={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        title="Confirm Log Out"
      >
        <p className="text-sm text-body mb-6">
          Are you sure you want to log out?
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmLogoutOpen(false)}
          >
            Cancel
          </Button>
          <Button size="sm" onClick={handleLogout}>
            Log Out
          </Button>
        </div>
      </Dialog>
    </>
  );
}
