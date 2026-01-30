// Updated Submit.jsx
import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import StepIndicator from "./StepIndecator";

const pageVariants = {
  initial: { opacity: 0, x: "100vw", scale: 0.8 },
  in: { opacity: 1, x: 0, scale: 1 },
  out: { opacity: 0, x: "-100vw", scale: 1.2 }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5
};

const Submit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const form = document.getElementById("submit-form");

    if (!form) return;

    const handleSubmit = (e) => {
      e.preventDefault();
      const agreement = document.getElementById("agreement");
      if (!agreement.checked) {
        alert("You must accept terms and conditions to submit.");
        return;
      }
      alert("Registration Submitted!");
      // Optionally, navigate to a success page or reset
    };

    form.addEventListener("submit", handleSubmit);

    return () => form.removeEventListener("submit", handleSubmit);
  }, []);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="min-h-screen flex items-center justify-center bg-[#f6f3ee] px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-5xl bg-white flex flex-col md:flex-row shadow-2xl rounded-2xl overflow-hidden transform transition-all duration-300 hover:shadow-3xl">
        {/* Left Image Section */}
        <div className="md:w-1/3 w-full bg-[#efe7dc] flex items-center justify-center p-6 animate-fade-in">
          <img
            src="src/assets/shoe1.jpg"
            alt="Product"
            className="max-h-full object-contain transform transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Right Content Section */}
        <div className="md:w-2/3 w-full px-6 sm:px-10 lg:px-16 py-10">
          {/* Title */}
          <h1 className="text-xl sm:text-2xl lg:text-3xl tracking-[0.3em] text-indigo-700 font-semibold mb-6 animate-slide-in">
            REGISTRATION
          </h1>

          {/* Step Indicator */}
          <StepIndicator />

          <p className="text-green-700 mb-6 sm:mb-10 font-medium animate-fade-in-delayed">
            Send an optional message
          </p>

          {/* Form Content */}
          <form id="submit-form" className="space-y-6">
            <textarea
              placeholder="Your message here!"
              className="w-full border-b border-gray-300 outline-none resize-none h-28 text-sm bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
            />

            {/* Terms Agreement */}
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <input id="agreement" type="checkbox" className="accent-green-700 transform transition-transform duration-300 hover:scale-110" />
              <span>Please accept terms and conditions?</span>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 mt-8 sm:mt-12">
              <button
                type="button"
                onClick={() => navigate('/additional')}
                className="bg-[#e7dccd] px-4 sm:px-6 py-2 sm:py-3 text-sm font-medium hover:bg-[#dccdb7] transition-all duration-300 ease-in-out rounded-md shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                ← Backward
              </button>

              <button
                type="submit"
                className="bg-[#6b7f47] text-white px-6 sm:px-8 py-2 sm:py-3 text-sm font-medium hover:bg-[#5d6f3c] transition-all duration-300 ease-in-out rounded-md shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                Submit ✓
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default Submit;