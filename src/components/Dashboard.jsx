import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div
      className={`p-6 rounded-2xl shadow-lg text-center transition-colors duration-500 ${
        isLoggedIn
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-800"
      }`}
    >
      <h2 className="text-2xl font-bold mb-2">
        {isLoggedIn ? "Welcome Back! 🎉" : "Please Log In 🔒"}
      </h2>
      <p className="text-lg">
        {isLoggedIn
          ? "You now have access to exclusive content."
          : "You need to log in to see the content."}
      </p>
    </div>
  );
};

export default Dashboard;
