// Updated Additional.jsx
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

const Additional = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const form = document.getElementById("additional-form");

    if (!form) return;

    const handleSubmit = (e) => {
      e.preventDefault();

      const address = document.getElementById("address");
      const city = document.getElementById("city");
      const zip = document.getElementById("zip");
      const country = document.getElementById("country");

      // Clear previous errors
      [address, city, zip, country].forEach((input) => {
        input.classList.remove(
          "border-red-500",
          "placeholder-red-500",
          "animate-pulse",
          "text-red-600",
          "font-bold"
        );
      });

      const setError = (input, message) => {
        input.value = "";
        input.placeholder = message;
        input.classList.add(
          "border-red-500",
          "placeholder-red-500",
          "text-red-600",
          "font-bold",
          "animate-pulse",
          "transition-all",
          "duration-200",
          "ease-in-out"
        );
        input.focus();
      };

      // Validation
      if (address.value.trim() === "") return setError(address, "Address is required");
      if (city.value.trim() === "") return setError(city, "City is required");
      if (zip.value.trim() === "") return setError(zip, "Zip code is required");
      if (country.value === "Your country") return setError(country, "Select a country");

      navigate("/submit");
    };

    form.addEventListener("submit", handleSubmit);

    const inputIds = ["address", "city", "zip"];
    inputIds.forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;

      input.addEventListener("input", () => {
        input.classList.remove("border-red-500", "placeholder-red-500", "text-red-600", "font-bold", "animate-pulse");
        // Reset placeholder
        if (id === "address") input.placeholder = "Address";
        if (id === "city") input.placeholder = "City";
        if (id === "zip") input.placeholder = "Zip Code";
      });
    });

    const countrySelect = document.getElementById("country");
    countrySelect.addEventListener("change", () => {
      countrySelect.classList.remove("border-red-500", "text-red-600", "font-bold", "animate-pulse");
    });

    return () => form.removeEventListener("submit", handleSubmit);
  }, [navigate]);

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
            src="src/assets/shoe3.jpg"
            alt="Product"
            className="max-h-full object-contain transform transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Right Form Section */}
        <div className="md:w-2/3 w-full px-6 sm:px-10 lg:px-16 py-10">
          {/* Title */}
          <h1 className="text-xl sm:text-2xl lg:text-3xl tracking-[0.3em] text-indigo-700 font-semibold mb-6 animate-slide-in">
            REGISTRATION
          </h1>

          {/* Step Indicator */}
          <StepIndicator />

          <p className="text-green-700 mb-6 sm:mb-10 font-medium animate-fade-in-delayed">
            Please fill with additional info
          </p>

          {/* Form */}
          <form id="additional-form" className="space-y-6 sm:space-y-8 text-sm text-gray-600">
            <input
              id="address"
              type="text"
              placeholder="Address"
              className="w-full border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                id="city"
                type="text"
                placeholder="City"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
              <input
                id="zip"
                type="text"
                placeholder="Zip Code"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
            </div>

            <select
              id="country"
              className="w-full border-b border-gray-300 outline-none py-2 bg-transparent text-gray-500 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
            >
              <option>Your country</option>
              <option>Pakistan</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
            </select>

            {/* Buttons */}
            <div className="flex justify-end gap-4 mt-8 sm:mt-10">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="bg-[#e7dccd] px-4 sm:px-6 py-2 sm:py-3 text-sm font-medium hover:bg-[#dccdb7] transition-all duration-300 ease-in-out rounded-md shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                ← Backward
              </button>

              <button
                type="submit"
                className="bg-[#6b7f47] px-4 sm:px-6 py-2 sm:py-3 text-sm font-medium tracking-wide hover:bg-[#49572f] transition-all duration-300 ease-in-out rounded-md shadow-md hover:shadow-lg transform hover:-translate-y-1 text-white"
              >
                Forward →
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default Additional;