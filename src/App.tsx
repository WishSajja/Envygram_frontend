import { useEffect, useState } from "react";
import { UserContext } from "./context/usercontext";
import LoginForm from "./pages/LoginForm/LoginForm";
import SignUpForm from "./pages/SignUpForm/SignUpForm";
import Home from "./pages/home/Home";
import Profile from "./pages/ProfilePage/ProfilePage";
import type { userDataSchema } from "./services/userService";
import { clearTokens } from "./services/authTokens";
import { getCurrentUser } from "./services/authService";
import { Routes, Route, Navigate } from "react-router";
import NotFound from "./Components/NotFound/NotFound";
import EnvygramLoader from "./Components/LoadingScreen/EnvygramLoader";
import ChatPage from "./pages/Chatpage/ChatPage";

function App() {
  const [loggedInUserData, setloggedInUserData] =
    useState<userDataSchema | null>(null);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const [isLoading, setIsLoading] = useState(true);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  useEffect(() => {
    const restoreSession = async () => {
      const accessToken = localStorage.getItem("accessToken");

      if (!accessToken) {
        setIsLoading(false);
        return;
      }

      try {
        const user = await getCurrentUser();
        setloggedInUserData(user);
      } catch (error) {
        console.error("Session restoration failed:", error);
        clearTokens();
        setloggedInUserData(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  if (isLoading) {
    return <EnvygramLoader />;
  }

  return (
    <div className="App">
      <div
        className="blur"
        style={{
          top: "-18%",
          right: "0",
        }}
      ></div>

      <div
        className="blur"
        style={{
          top: "36%",
          left: "-8rem",
        }}
      ></div>

      <UserContext.Provider
        value={{
          loggedInUserData,
          setloggedInUserData,
          refreshKey,
          setRefreshKey,
          followersCount,
          setFollowersCount,
          followingCount,
          setFollowingCount,
        }}
      >
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignUpForm />} />

          <Route
            path="/chat"
            element={
              loggedInUserData ? <ChatPage /> : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/"
            element={
              loggedInUserData ? <Home /> : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/profile"
            element={
              loggedInUserData ? <Profile /> : <Navigate to="/login" replace />
            }
          />

          {/* Catch all unmatched routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </UserContext.Provider>
    </div>
  );
}

export default App;
