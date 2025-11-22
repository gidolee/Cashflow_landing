import React from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
const Navbar = () => {
  return (
    <nav className="w-full p-4 flex justify-start items-center sticky top-0 z-10 bg-white">
      <div className="navbar-logo">
        <a
          href="#hero"
          className="text-2xl font-bold text-blue-800 hover:text-blue-600 transition duration-300 p-6"
        >
          CashFlow
        </a>
      </div>
      <ul className="flex space-x-6 p-6 ">
        <li>
          <a
            href="#Home"
            className="text-gray-500 hover:text-blue-600 transition duration-300 font-medium text-sm"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#Product"
            className="text-gray-500 hover:text-blue-600 transition duration-300 font-medium text-sm"
          >
            Products
            <span>
              <KeyboardArrowDownIcon />
            </span>
          </a>
        </li>
        <li>
          <a
            href="#Resources"
            className="text-gray-500 hover:text-blue-600 transition duration-300 font-medium text-sm"
          >
            Resources
            <span>
              <KeyboardArrowDownIcon />
            </span>
          </a>
        </li>
        <li>
          <a
            href="#Pricing"
            className="text-gray-500 hover:text-blue-600 transition duration-300 font-medium text-sm"
          >
            Pricing
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
