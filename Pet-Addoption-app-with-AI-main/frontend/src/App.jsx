import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/NavBar/Navbar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import Services from "./Components/Services/Services";
import Contact from "./Components/Contact/Contact";
import Pets from "./Components/Pets/Pets";
import AdoptForm from "./Components/AdoptForm/AdoptForm";
import AdminLogin from "./Components/AdminPanel/AdminLogin";
import "./App.css";
import Signup from "./pages/Signup";
import SignIn from "./pages/Signin";
import Aibot from "./pages/Aibot"
import AdoptionForm from "./pages/AdoptionForm"
import AdoptionSuccess from "./pages/AdoptionSuccess";
import PetOwnerDashboard from "./pages/PetOwnerDashboard";


const Layout = ({ children }) => (
  <>
    <Navbar title="PawFinds" />
    {children}
    <Footer title="PawFinds" />
  </>
);

const App = () => {
  return (
    <Router>
      <Routes>

      <Route path="/" element={<Signup/>}/>
      <Route path="/signin" element={<SignIn/>}/>

        <Route 
          path="/home" 
          element={
            <Layout>
              <Home description="Ensure you are fully prepared to provide proper care and attention to your pet before welcoming them into your home." />
            </Layout>
          } 
        />

        <Route 
          path="/services" 
          element={
            <Layout>
              <Services />
            </Layout>
          } 
        />

        <Route 
          path="/contact" 
          element={
            <Layout>
              <Contact />
            </Layout>
          } 
        />

        <Route 
          path="/pets" 
          element={
            <Layout>
              <Pets />
            </Layout>
          } 
        />

          <Route path="/Aibot" element={<Aibot/>}/>
        <Route 
          path="/adopt-form" 
          element={
            <Layout>
              <AdoptForm />
            </Layout>
          } 
        />
        <Route 
          path="/admin" 
          element={<AdminLogin />} 
        />
         <Route path="/adoption-form" element={ <Layout><AdoptionForm /> </Layout>} />
         <Route path="/adoption-success" element={<AdoptionSuccess />} />
         <Route path="/my-pets" element={<PetOwnerDashboard />} />

      </Routes>
    </Router>
  );
};

export default App;
