import React, { useEffect, useState } from "react";
import { HomePage } from "./components/HomePage";
import { ServicesPage } from "./components/ServicesPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { LoginPage } from "./components/LoginPage";
import { AdminLayout } from "./components/AdminLayout";
import { GuestLayout } from "./components/GuestLayout";
import { StudentLayout } from "./components/StudentLayout";
import { Toaster } from "./components/ui/sonner";
import { api } from "./lib/api";

type UserRole = "admin" | "guest" | "student";
type AppState =
  | "home"
  | "services"
  | "about"
  | "contact"
  | "login"
  | "dashboard";

interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  studentId?: string;
}

export default function App() {
  const [currentState, setCurrentState] =
    useState<AppState>("home");
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );

  // Restore session on refresh if cookie is present
  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const u = await api.auth.sessionMe();
        if (!ignore && u) {
          const normalized: User = { id: (u as any).id || (u as any)._id || '', username: (u as any).username, role: (u as any).role, name: (u as any).name, studentId: (u as any).studentId };
          setCurrentUser(normalized);
          setCurrentState('dashboard');
        }
      } catch {
        // not logged in; stay on current page
      }
    })();
    return () => { ignore = true; };
  }, []);

  const handleLoginClick = () => {
    setCurrentState("login");
  };

  const handleServicesClick = () => {
    setCurrentState("services");
  };

  const handleAboutClick = () => {
    setCurrentState("about");
  };

  const handleContactClick = () => {
    setCurrentState("contact");
  };

  const handleLogin = async (username: string, password: string, role: UserRole) => {
    try {
      // Use session-based login (cookie-backed)
      const { user } = await api.auth.sessionLogin(username, password);
      if (user.role !== role) throw new Error("Role mismatch: your account role doesn't match the selected role");
      const normalized: User = { id: user.id, username: user.username, role: user.role, name: user.name, studentId: (user as any).studentId };
      setCurrentUser(normalized);
      setCurrentState("dashboard");
    } catch (err: any) {
      alert(err?.message || "Login failed");
    }
  };

  const handleLogout = async () => {
    try { await api.auth.logout(); } catch {}
    api.setAuthToken(null);
    setCurrentUser(null);
    setCurrentState("home");
  };

  const handleBackToHome = () => {
    setCurrentState("home");
  };

  // Home Page
  if (currentState === "home") {
    return (
      <>
        <HomePage 
          onLoginClick={handleLoginClick}
          onServicesClick={handleServicesClick}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <Toaster />
      </>
    );
  }

  // Services Page
  if (currentState === "services") {
    return (
      <>
        <ServicesPage 
          onBack={handleBackToHome}
          onLoginClick={handleLoginClick}
        />
        <Toaster />
      </>
    );
  }

  // About Page
  if (currentState === "about") {
    return (
      <>
        <AboutPage 
          onBack={handleBackToHome}
          onLoginClick={handleLoginClick}
        />
        <Toaster />
      </>
    );
  }

  // Contact Page
  if (currentState === "contact") {
    return (
      <>
        <ContactPage 
          onBack={handleBackToHome}
          onLoginClick={handleLoginClick}
        />
        <Toaster />
      </>
    );
  }

  // Login Page
  if (currentState === "login") {
    return (
      <>
        <LoginPage
          onLogin={handleLogin}
          onBack={handleBackToHome}
        />
        <Toaster />
      </>
    );
  }

  // Dashboard
  if (currentState === "dashboard" && currentUser) {
    switch (currentUser.role) {
      case "admin":
        return (
          <>
            <AdminLayout
              user={currentUser}
              onLogout={handleLogout}
            />
            <Toaster />
          </>
        );
      case "guest":
        return (
          <>
            <GuestLayout
              user={currentUser}
              onLogout={handleLogout}
            />
            <Toaster />
          </>
        );
      case "student":
        return (
          <>
            <StudentLayout
              user={currentUser}
              onLogout={handleLogout}
            />
            <Toaster />
          </>
        );
    }
  }

  return <div>Loading...</div>;
}