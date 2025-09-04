import { useAuth } from "../context/AuthContext";

const AuthButtons = () => {
  const { isLoggedIn, login, logout } = useAuth();

  return (
    <div className="mt-6">
      {isLoggedIn ? (
        <button
          onClick={logout}
          className="px-5 py-2 rounded-xl bg-red-500 text-white font-semibold
                     hover:bg-red-600 active:scale-95 transition"
        >
          Logout
        </button>
      ) : (
        <button
          onClick={login}
          className="px-5 py-2 rounded-xl bg-green-500 text-white font-semibold
                     hover:bg-green-600 active:scale-95 transition"
        >
          Login
        </button>
      )}
    </div>
  );
};

export default AuthButtons;
