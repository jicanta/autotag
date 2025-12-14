import React, { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { useDataContext } from "./components/DataContext";
import { AuthPage } from "./components/AuthPage";
import { LandingPage } from "./components/LandingPage";

const App: React.FC = () => {
  const { user, login } = useDataContext();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [demoError, setDemoError] = useState<string | null>(null);

  const handleDemo = async () => {
    setDemoError(null);
    try {
      await login("admin", "admin");
    } catch (err) {
      setDemoError(err instanceof Error ? err.message : "No se pudo entrar al demo");
    }
  };

  if (user) return <Dashboard />;

  if (showAuth) {
    return (
      <AuthPage
        startMode={authMode}
        onBack={() => setShowAuth(false)}
      />
    );
  }

  return (
    <LandingPage
      onOpenAuth={(mode) => {
        setAuthMode(mode);
        setShowAuth(true);
      }}
      onDemo={handleDemo}
      demoError={demoError}
    />
  );
};

export default App;
