import React from "react";
import AppRoutes from "./routes/AppRoutes";

const App = React.memo(() => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppRoutes />
    </div>
  );
});

App.displayName = "App";
export default App;
