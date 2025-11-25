import React from "react";
import "./vehicle.css";
import { FaClock } from "react-icons/fa";

const categories = [
  {
    title: "Bikes & Scooty",
    desc: "Professional cleaning for two-wheelers with special attention to detail",
    tags: ["Bikes", "Scooters"],
    price: "₹199",
    time: "20-30 mins",
    img: "./vehicleCategories/Bikes & Scooty.avif",
  },
  {
    title: "Cars",
    desc: "Complete car cleaning and detailing for all car models",
    tags: ["Hatchbacks", "Sedans", "SUVs"],
    price: "₹499",
    time: "45-60 mins",
    img: "./vehicleCategories/Cars.png",
  },
  {
    title: "Vans & Auto",
    desc: "Specialized cleaning for commercial and passenger vehicles",
    tags: ["Vans", "Autos", "Minivans"],
    price: "₹799",
    time: "60-90 mins",
    img: "./vehicleCategories/Van.webp",
  },
  {
    title: "Trucks",
    desc: "Heavy-duty cleaning for trucks and large commercial vehicles",
    tags: ["Pickups", "Trucks", "LORRY"],
    price: "₹1299",
    time: "2-3 hours",
    img: "./vehicleCategories/Trucks.avif",
  },
];

const VehicleCategories = () => {
  return (
    <section id="vehiclecategories" className="w-full py-16 px-6 md:px-12 bg-gradient-to-b from-white to-blue-50">
      {/* Heading */}
      <div className="text-center mt-10 mb-14">
        <h2 className="text-4xl md:text-5xl font-bold">
          Vehicle{" "}
          <span className="bg-gradient-to-r from-yellow-500 to-yellow-700 bg-clip-text text-transparent">
            Categories
          </span>
        </h2>
        <p className="text-gray-600 mt-3 text-lg">
          We clean all types of vehicles with specialized care and attention
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat, index) => (
          <div key={index} className="vehicle-card">
            {/* Icon */}
            <img
              src={cat.img}
              alt={cat.title}
              className="w-16 mx-auto mb-4 floating-icon"
            />

            <h3 className="text-xl font-semibold text-[#0C2B4E] mb-2">
              {cat.title}
            </h3>

            <p className="text-gray-600 text-sm">{cat.desc}</p>

            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {cat.tags.map((tag, idx) => (
                <span key={idx} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            {/* Price */}
            <p className="price-text">From {cat.price}</p>

            {/* Time */}
            <p className="duration-text">
              <FaClock className="inline text-sm mr-2" />
              {cat.time}
            </p>

            {/* Button */}
            <button className="select-btn">Select Vehicle</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VehicleCategories;
 