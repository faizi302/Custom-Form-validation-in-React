// Updated Register.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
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

const Register = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const form = document.getElementById("register-form");

    const handleSubmit = (e) => {
      e.preventDefault();

      const firstName = document.getElementById("first-name");
      const lastName = document.getElementById("last-name");
      const email = document.getElementById("email");
      const phone = document.getElementById("phone");
      const age = document.getElementById("age");
      const agreement = document.getElementById("agreement");

      if (!firstName || !lastName || !email || !phone || !age || !agreement) return;

      // Clear previous errors
    //   [firstName, lastName, email, phone, age].forEach((input) => {
    //     input.classList.remove(
    //       "border-red-500",
    //       "placeholder-red-500",
    //       "animate-pulse",
    //       "text-red-600",
    //       "font-bold"
    //     );
    //   });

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

      // Validation with transition
      if (firstName.value.trim() === "") return setError(firstName, "First name is required");
      if (lastName.value.trim() === "") return setError(lastName, "Last name is required");
      if (email.value.trim() === "") return setError(email, "Email is required");
      if (!/^\S+@\S+\.\S+$/.test(email.value)) return setError(email, "Enter a valid email");
      if (phone.value.trim() === "") return setError(phone, "Phone number is required");
      if (age.value.trim() === "" || isNaN(age.value) || age.value <= 0) return setError(age, "Enter a valid age");
      if (!agreement.checked) {
        alert("You must agree to continue");
        return;
      }

      navigate("/additional");
    };

    form.addEventListener("submit", handleSubmit);

    const inputIds = ["first-name", "last-name", "email", "phone", "age"];
    inputIds.forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;

      input.addEventListener("input", () => {
        input.classList.remove("border-red-500", "placeholder-red-500", "text-red-600", "font-bold", "animate-pulse");
        // Reset placeholder
        if (id === "first-name") input.placeholder = "First Name";
        if (id === "last-name") input.placeholder = "Last Name";
        if (id === "email") input.placeholder = "Your Email";
        if (id === "phone") input.placeholder = "Phone Number";
        if (id === "age") input.placeholder = "Age";
      });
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
      className="min-h-screen  flex items-center justify-center bg-[#f6f3ee] px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-5xl bg-white flex flex-col md:flex-row shadow-2xl rounded-2xl overflow-hidden transform transition-all duration-300 hover:shadow-3xl">
        {/* Left Image */}
        <div className="md:w-1/3 w-full bg-[#efe7dc] flex items-center justify-center p-0 animate-fade-in">
          <img
            src="src/assets/shoe1.jpg"
            alt="Product"
            className="max-w-full h-full transform transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Form */}
        <div className="md:w-2/3 w-full px-6 sm:px-10 lg:px-16 py-10">
          <h1 className="text-xl sm:text-2xl lg:text-3xl tracking-[0.3em] text-indigo-700 font-semibold mb-4 sm:mb-6 animate-slide-in">
            REGISTRATION
          </h1>

          <StepIndicator />
          <p className="text-green-700 mb-4 sm:mb-6 font-medium animate-fade-in-delayed">Please fill with your details</p>

          <form id="register-form" className="space-y-6 text-sm text-gray-600">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                id="first-name"
                type="text"
                placeholder="First Name"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
              <input
                id="last-name"
                type="text"
                placeholder="Last Name"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                id="email"
                type="email"
                placeholder="Your Email"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
              <input
                id="phone"
                type="text"
                placeholder="Phone Number"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center">
              <input
                id="age"
                type="text"
                placeholder="Age"
                className="border-b border-gray-300 outline-none py-2 bg-transparent placeholder-gray-400 focus:border-green-700 transition-all duration-300 ease-in-out transform focus:scale-105"
              />
              <div className="flex items-center gap-4 sm:gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" defaultChecked className="accent-green-700 transform transition-transform duration-300 hover:scale-110" /> Male
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" className="accent-green-700 transform transition-transform duration-300 hover:scale-110" /> Female
                </label>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-gray-500">
              <input id="agreement" type="checkbox" className="mt-1 accent-green-700 transform transition-transform duration-300 hover:scale-110" />
              <p>Nor again is there anyone who loves or pursues or desires to obtain.</p>
            </div>

            <div className="flex justify-end mt-6 sm:mt-8">
              <button
                type="submit"
                className="bg-[#e7dccd] px-4 sm:px-6 py-2 sm:py-3 text-sm font-medium tracking-wide hover:bg-[#dccdb7] transition-all duration-300 ease-in-out rounded-md shadow-md hover:shadow-lg transform hover:-translate-y-1"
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

export default Register;