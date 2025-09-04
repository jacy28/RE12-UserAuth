import Dashboard from "./components/Dashboard";
import AuthButtons from "./components/AuthButtons";

function App() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-50">
      <h1 className="text-4xl font-bold">🔑 User Authentication</h1>
      <Dashboard />
      <AuthButtons />
    </div>
  );
}

export default App;
