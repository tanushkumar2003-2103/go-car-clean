  import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const LegalPolicies = () => {
  const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  const policies = [
    {
      title: "Privacy Policy",
      content: [
        "Essential data collection for service delivery",
        "Secure storage and no unauthorized sharing",
        "Contact info used only for service communication",
        "Encrypted payment processing",
        "Data access and deletion rights",
        "Vehicle and location confidentiality",
        "Functional cookies only",
        "Regular security audits",
      ],
    },
    {
      title: "Terms & Conditions",
      content: [
        "Booking through official channels only",
        "2-hour cancellation policy",
        "Safety protocols and property respect",
        "Customer parking and utility requirements",
        "No liability for pre-existing damages",
        "Service quality guarantee",
        "Price variation based on vehicle",
        "Periodic terms updates",
      ],
    },
  ];

  return (
    <div id="legal" className="w-full flex  flex-col items-center px-5   md:px-20 py-16">
      <h1 className="text-4xl font-bold text-center mt-10 mb-10 text-[#0C2B4E]">
        Legal Policies
      </h1>

      <div className="w-full max-w-4xl space-y-5">
        {policies.map((item, index) => (
          <div
            key={index}
            className="bg-gray-100 rounded-xl px-6 py-4 shadow hover:shadow-md transition-all duration-300"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-lg font-medium text-gray-700"
            >
              {item.title}
              {open === index ? (
                <FiMinus className="text-[#DB8820] text-2xl" />
              ) : (
                <FiPlus className="text-[#DB8820] text-2xl" />
              )}
            </button>

            {/* Dropdown Content */}
            <div
              className={`overflow-hidden transition-all duration-500 ${
                open === index ? "max-h-[500px] mt-4" : "max-h-0"
              }`}
            >
              <ul className="list-disc pl-6 text-gray-600 space-y-1">
                {item.content.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegalPolicies;
