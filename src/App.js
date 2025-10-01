import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";
import BookingForm from "./pages/BookingForm"; // ✅ only once import

// Components
import Header from "./components/Header";
import Banner from "./components/Banner"; // ✅ Banner import

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Banner />   {/* Banner only on Home page */}
              <Home />
            </>
          }
        />

        {/* Product List Page */}
        <Route path="/list/:category" element={<ListPage />} />

        {/* Product Detail Page */}
        <Route path="/product/:id" element={<DetailPage />} />

        {/* Booking Page */}
        <Route path="/booking/:id" element={<BookingForm />} />
      </Routes>
    </Router>
  );
}

export default App;
