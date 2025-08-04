import React from 'react';
import "./App.css"
import { Routes, Route } from "react-router-dom";

// Toast
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Error } from './component/layout/Error';
import ScrollToTop from './component/ScrollToTop/ScrollToTop';
import Header from './component/layout/Header';
import Footer from './component/page/Footer';
import Hero from './component/page/Hero';
import Stats from './component/page/Stats';
import Services from './component/page/Services';
import AgentTravelBooking from './component/agent/AgentTravelBooking';
import AgentTravel from './component/agent/AgentTravel';
import HowItWorks from './component/page/HowItWorks';
import Trust from './component/page/Trust';
import ContactPage from './component/page/ContactPage';
import AboutPage from './component/page/AboutPage';
import SignupPage from './component/Authentication/SignupPage';
import LoginPage from './component/Authentication/LoginPage';
import { Logout } from './component/Authentication/Logout';
import Sidebar from './component/dashboard/Sidebar';
import ForgetPassword from './component/Authentication/forgetpassword';
import WhatsAppButton from './component/page/WhatsAppButton';

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Header />
      <WhatsAppButton />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Stats />
              <Services />
              <HowItWorks />
              <Trust />
            </>
          }
        />
        <Route path="*" element={<Error />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/travel-booking" element={<AgentTravelBooking />} />
        <Route path="/agent" element={<AgentTravel />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/account-forgetpassword" element={<ForgetPassword />} />

        <Route path="/sidebar" element={<Sidebar />} />
      </Routes>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </>
  );
};

export default App;
