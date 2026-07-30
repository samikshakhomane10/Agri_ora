import { useState } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import { useLanguage } from "./context/LanguageContext";
import Splash1 from "./components/Splash1";
import LanguageScreen from "./components/LanguageScreen";
import AgriOraLanding from "./pages/AgriOraLanding";

import Home from "./pages/Home";
import SelectRole from "./pages/SelectRole";
import LoginSelection from "./pages/LoginSelection";
import FarmerLogin from "./pages/FarmerLogin";
import CustomerLogin from "./pages/CustomerLogin";
import CustomerRegister from "./pages/CustomerRegister";
import AdminLogin from "./pages/AdminLogin";

import FarmerDashboard from "./pages/FarmerDashboard";
import AddProduct from "./pages/AddProduct";
import MyFarmerProducts from "./pages/MyFarmerProducts";
import FarmerEarnings from "./pages/FarmerEarnings";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import MyOrders from "./pages/MyOrders";

// --- SAFE LOCALSTORAGE PARSER ---
function safeParseJSON(val) {
  if (!val || val === "undefined" || val === "null") return null;
  try {
    return JSON.parse(val);
  } catch (e) {
    return null;
  }
}

// --- PROTECTED ROUTE GUARDS ---

function RequireCustomer({ children }) {
  const user = safeParseJSON(localStorage.getItem("user")) || safeParseJSON(localStorage.getItem("customerData"));
  if (!user) {
    return <Navigate to="/customer-login" replace />;
  }
  return children;
}

function RequireFarmer({ children }) {
  const user = safeParseJSON(localStorage.getItem("user")) || safeParseJSON(localStorage.getItem("farmerData"));
  if (!user) {
    return <Navigate to="/farmer-login" replace />;
  }
  return children;
}

function RequireAdmin({ children }) {
  const user = safeParseJSON(localStorage.getItem("user")) || safeParseJSON(localStorage.getItem("adminData"));
  if (!user) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
}


function LandingPage() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <Splash1 onNext={() => setShowSplash(false)} />;
  }

  const savedLang = localStorage.getItem("lang") || localStorage.getItem("language");
  if (!savedLang) {
    return <LanguageScreen />;
  }

  return <Navigate to="/select-role" replace />;
}

function App() {
  const { language, setLanguage } = useLanguage();
  const lang = language || localStorage.getItem("lang") || localStorage.getItem("language") || "en";

  return (
    <Routes>

      {/* AgriOra Landing Page */}
      <Route
        path="/"
        element={<AgriOraLanding />}
      />

      <Route
        path="/landing"
        element={<AgriOraLanding />}
      />

      <Route
        path="/home"
        element={<Home language={language} />}
      />

      <Route
        path="/language-selection"
        element={<LanguageScreen />}
      />

      <Route
        path="/language"
        element={<LanguageScreen />}
      />

      {/* STEP 1: Role Selection Page */}
      <Route
        path="/select-role"
        element={<SelectRole language={language} />}
      />

      <Route
        path="/login"
        element={<SelectRole language={language} />}
      />

      {/* Login Routes with Aliases */}
      <Route
        path="/farmer-login"
        element={<FarmerLogin language={language} />}
      />
      <Route
        path="/farmer/login"
        element={<FarmerLogin language={language} />}
      />

      <Route
        path="/customer-login"
        element={<CustomerLogin language={language} />}
      />
      <Route
        path="/customer/login"
        element={<CustomerLogin language={language} />}
      />

      <Route
        path="/customer-register"
        element={<CustomerRegister language={language} />}
      />

      <Route
        path="/admin-login"
        element={<AdminLogin language={language} />}
      />
      <Route
        path="/admin/login"
        element={<AdminLogin language={language} />}
      />

      {/* Products Catalog & Navigation Routes */}
      <Route
        path="/products"
        element={<ProductsPage language={language} />}
      />
      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />
      <Route
        path="/product-details"
        element={<ProductDetails />}
      />
      <Route
        path="/products/:category"
        element={<ProductsPage language={language} />}
      />
      <Route
        path="/categories"
        element={<ProductsPage language={language} />}
      />
      <Route
        path="/farmers"
        element={<Home language={language} />}
      />
      <Route
        path="/about"
        element={<Home language={language} />}
      />
      <Route
        path="/contact"
        element={<Home language={language} />}
      />

      {/* Protected Customer Routes */}
      <Route
        path="/customer-dashboard"
        element={
          <RequireCustomer>
            <CustomerDashboard language={language} />
          </RequireCustomer>
        }
      />

      <Route
        path="/my-orders"
        element={
          <RequireCustomer>
            <MyOrders language={language} />
          </RequireCustomer>
        }
      />

      {/* Protected Farmer Routes */}
      <Route
        path="/farmer-dashboard"
        element={
          <RequireFarmer>
            <FarmerDashboard language={language} />
          </RequireFarmer>
        }
      />

      <Route
        path="/add-product"
        element={
          <RequireFarmer>
            <AddProduct language={language} />
          </RequireFarmer>
        }
      />

      <Route
        path="/my-products"
        element={
          <RequireFarmer>
            <MyFarmerProducts language={language} />
          </RequireFarmer>
        }
      />

      <Route
        path="/my-inventory"
        element={
          <RequireFarmer>
            <MyFarmerProducts language={language} />
          </RequireFarmer>
        }
      />

      <Route
        path="/farmer-earnings"
        element={
          <RequireFarmer>
            <FarmerEarnings language={language} />
          </RequireFarmer>
        }
      />

      {/* Protected Admin Routes */}
      <Route
        path="/admin-dashboard"
        element={
          <RequireAdmin>
            <AdminDashboard language={language} />
          </RequireAdmin>
        }
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Home language={language} />}
      />

    </Routes>
  );
}

export default App;