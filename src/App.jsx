import "./App.css";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import StaffingDashboard from "./pages/StaffingDashboard";
import StaffingInfo from "./pages/StaffingInfo";
import StaffingReport from "./pages/StaffingReport";
import TalentDashboard from "./pages/TalentDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

function AppRoutes() {
  const { pathname } = useLocation();
  const hideLayoutRoutes = ["/", "/login", "/signup", "/forgot-password"];
  const shouldShowLayout = !hideLayoutRoutes.includes(pathname);

  return (
    <>
      {shouldShowLayout && <Sidebar />}
      <Routes>
        <Route
          path="/dashboard"
          element={<StaffingDashboard />}
        />
        <Route
          path="/staffing-info"
          element={<StaffingInfo />}
        />
        <Route
          path="/staffing-report"
          element={<TalentDashboard />}
        />
        <Route
          path="/talent-dashboard"
          element={<TalentDashboard />}
        />
        <Route
          path="/"
          element={<Login />}
        />
        <Route
          path="/signup"
          element={<Signup />}
        />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />
      </Routes>
      {shouldShowLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;