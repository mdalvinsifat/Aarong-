import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";
import { SlLocationPin } from "react-icons/sl";
import { MdOutlineAccountCircle } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { IoBagOutline } from "react-icons/io5";
import { BsThreeDots, BsList } from "react-icons/bs";

const Navber = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full shadow-md sticky top-0 bg-white z-50">
      {/* Top Section */}
      <div className="flex justify-between items-center px-4 md:px-10 py-3">
        {/* Left: Logo & Brand */}
        <div className="flex items-center gap-5">
          <img
            src="https://static.youthop.com/uploads/sites/2/2021/08/aarong-logo.jpg"
            alt="logo"
            className="w-16 md:w-20"
          />

          {/* Hidden on mobile */}
          <div className="hidden lg:flex gap-6 items-center">
            <h1 className="text-lg font-medium">TAAGA</h1>
            <h1 className="text-lg font-medium">TAAGA MAN</h1>
            <h1 className="text-lg font-medium">HERSTORY</h1>
            <h1>
              <span className="font-bold">Aarong</span> <br />
              <span className="text-lg font-bold">earth</span>
            </h1>
          </div>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-5 text-2xl">
          {/* Search box hidden on small screens */}
          <div className="hidden md:flex border-b border-gray-400 items-center">
            <IoSearch className="text-gray-600" />
            <input
              type="text"
              placeholder="Search item"
              className="outline-none px-2 text-sm"
            />
          </div>

          <SlLocationPin className="cursor-pointer" />
          <NavLink to="Login">

          <MdOutlineAccountCircle className="cursor-pointer" />

          </NavLink>

          
          <CiHeart className="cursor-pointer" />
          <IoBagOutline className="cursor-pointer" />
          <BsThreeDots className="hidden md:block cursor-pointer" />

          {/* Mobile menu icon */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl"
          >
            <BsList />
          </button>
        </div>
      </div>

      {/* Nav Links */}
      <div
        className={`${
          menuOpen ? "block" : "hidden"
        } lg:block border-t border-gray-200 bg-white`}
      >
        <div className="flex flex-col lg:flex-row lg:justify-center lg:items-center gap-4 lg:gap-10 p-4">
          <NavLink to="/" className="hover:text-orange-600">
            Home
          </NavLink>
          <NavLink to="/about" className="hover:text-orange-600">
            About
          </NavLink>
          <NavLink to="/woman" className="hover:text-orange-600">
            Woman
          </NavLink>
          <NavLink to="/man" className="hover:text-orange-600">
            Man
          </NavLink>
          <NavLink to="/kids" className="hover:text-orange-600">
            Kids
          </NavLink>
          <NavLink to="/jewellery" className="hover:text-orange-600">
            Jewellery
          </NavLink>
          <NavLink to="/skin" className="hover:text-orange-600">
            Skin
          </NavLink>
          <NavLink to="/autumnsale" className="hover:text-orange-600">
            Autumn Sale
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navber;
