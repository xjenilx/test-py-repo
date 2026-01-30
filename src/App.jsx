import Panel from "./components/Panel";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ContactPage from "./components/ContactPage";
import Aboutpage from "./components/Aboutpage";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Home from "./components/Home";
import { AlgorithmVisualizer } from "./components/AlgorithmVisualizer";
import Roadmap from "./components/Roadmap";
import ProgressTracker from "./components/ProgressTracker";
import Resources from "./components/Resources";
import ProfilePage from "./components/ProfilePage";
import ProgressPage from "./components/ProgressPage";
import SettingsPage from "./components/SettingsPage";

const App = () => {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <Aboutpage />,
        },
        {
          path: "contact",
          element: <ContactPage />,
        },
        {
          path: "visualizer",
          element: <AlgorithmVisualizer />,
        },
        {
          path: "profile",
          element: <ProfilePage />,
        },
        {
          path: "progress",
          element: <ProgressPage />,
        },
        {
          path: "settings",
          element: <SettingsPage />,
        },
        {
          path: "roadmap",
          element: <Roadmap />,
        },
        {
          path: "resources",
          element: <Resources />,
        },
        {
          path: ":level",
          element: <Panel />,
        },
        {
          path: "auth",
          element: (
            <div className="w-screen h-screen flex flex-col items-center justify-center bg-black text-white">
              <Outlet />
            </div>
          ),
          children: [
            { index: true, element: <Login /> },
            { path: "login", element: <Login /> },
            { path: "signup", element: <Signup /> },
          ],
        },
      ],
    },
  ]);

  return (
    <main>
      <ProgressTracker />
      <RouterProvider router={appRouter} />
    </main>
  );
};

export default App;

