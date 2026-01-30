// Updated StepIndicator.jsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const steps = [
  { path: "/", index: 1 },
  { path: "/additional", index: 2 },
  { path: "/submit", index: 3 },
];

const StepIndicator = () => {
  const location = useLocation();
  const currentStep = steps.find((step) => step.path === location.pathname)?.index || 1;

  return (
    <div className="flex items-center gap-3 mb-8">
      {steps.map((step, idx) => (
        <React.Fragment key={step.path}>
          <NavLink
            to={step.path}
            className={`w-3 h-3 rounded-full block transition-all duration-500 ease-in-out ${
              currentStep >= step.index ? "bg-green-700 scale-110" : "bg-gray-300 scale-100"
            }`}
          />
          {idx < steps.length - 1 && (
            <span
              className={`w-10 h-[1px] transition-all duration-500 ease-in-out ${
                currentStep > step.index ? "bg-green-700" : "bg-gray-300"
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default StepIndicator;