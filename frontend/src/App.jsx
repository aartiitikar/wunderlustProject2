import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { FlashProvider } from "./context/FlashContext";
import Layout from "./components/Layout";
import ErrorPage from "./components/ErrorPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Listings from "./pages/Listings";
import ShowListing from "./pages/ShowListing";
import NewListing from "./pages/NewListing";
import EditListing from "./pages/EditListing";

function App() {
  return (
    <FlashProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/signup" />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/listings" element={<Listings />} />
            <Route
              path="/listings/new"
              element={
                <ProtectedRoute>
                  <NewListing />
                </ProtectedRoute>
              }
            />
            <Route path="/listings/:id" element={<ShowListing />} />
            <Route path="/listings/:id/edit" element={<EditListing />} />
            <Route path="*" element={<ErrorPage message="page not found!" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FlashProvider>
  );
}

export default App;
