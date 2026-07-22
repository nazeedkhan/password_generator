import React, { useState } from "react";
import { IoSettingsSharp } from "react-icons/io5";
import { FaHistory } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";
import { RiMenu2Line } from "react-icons/ri";
import Sidebar from "./Sidebar";
import { RiLockPasswordFill } from "react-icons/ri";
import { AiOutlineFileProtect } from "react-icons/ai";

const Navbar = ({ savedPasswords }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  function handleMenu() {
    setMobileMenu(!mobileMenu);
    console.log(mobileMenu);
  }

  // Slicing array to show only last 5 Passwords!!
  if (savedPasswords.length >= 5) {
    savedPasswords = savedPasswords.slice(
      savedPasswords.length - 5,
      savedPasswords.length,
    );
  }

  return (
    <>
      <div className="text-gray-300 sticky top-0 flex justify-between items-center px-4 py-3 bg-[#051424] w-full ">
        <div className="flex gap-3 justify-center items-center">
          <div
            className="min-[768px]:hidden text-xl text-white font-extrabold"
            onClick={handleMenu}
          >
            <RiMenu2Line />
          </div>
          <h1 className="text-xl font-bold text-[#c3d0ff]">SentinelVault</h1>
        </div>
        <div className="flex gap-4 ">
          <MdOutlineSecurity className="hover:text-[rgb(78,222,163)]" />
          <FaHistory className="hover:text-[rgb(78,222,163)]" />
          <IoSettingsSharp className="hover:text-[rgb(78,222,163)]" />
        </div>
      </div>

      {mobileMenu && (
        <>
          <div className="bg-[#051424] flex justify-between flex-col px-4 pt-4 h-screen left-0 top-13.25 pb-17.25 absolute w-full">
            <div
              className="absolute top-3 right-3 text-xl hover:bg-gray-700 hover:rounded-sm"
              onClick={handleMenu}
            >
              ❌
            </div>
            <div>
              <div className="bg-[#2d3345] rounded-xs p-2 mt-8">
                <p className="font-bold text-[rgb(104,154,242)]">
                  Secure Access
                </p>
                <h3 className="font-semibold text-gray-500">
                  Level 3 Encrypted
                </h3>
              </div>
              <div className="flex items-center flex-col justify-center gap-3">
                <button className="bg-green-300 mt-3 p-3 font-bold text-gray-800 rounded-sm w-full">
                  Recent Saved Passwords
                </button>
                <div className="flex flex-col-reverse gap-2 mt-2 w-full mb-4">
                  {savedPasswords.map((item, index) => {
                    return (
                      <div key={index}>
                        <p className="text-white font-semibold bg-[#282d3d] p-2 rounded-sm w-full">
                          {item.password}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 text-gray-300">
              <div className="flex gap-3 items-center">
                <RiLockPasswordFill />
                <p>Vault</p>
              </div>
              <div className="flex gap-3 items-center">
                <AiOutlineFileProtect />
                <p>Security Tips</p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
