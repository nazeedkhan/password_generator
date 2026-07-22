import React from "react";
import { RiLockPasswordFill } from "react-icons/ri";
import { AiOutlineFileProtect } from "react-icons/ai";

const Sidebar = ({ savedPasswords }) => {
  // Slicing array to show only last 5 Passwords!!
 if(savedPasswords.length >=5){
   savedPasswords = savedPasswords.slice(savedPasswords.length-5,savedPasswords.length);
 }
  // [1, 2, 3 ,4, 5, 6, 7, 8]
  // 8-5
  return (
    <>
      <div className="bg-[#051424] w-[25%] flex justify-between flex-col px-4 pt-4 h-screen sticky left-0 top-13.25 pb-17.25 max-[768px]:hidden">
        <div>
          <div className="bg-[#2d3345] rounded-xs p-2">
            <p className="font-bold text-[rgb(104,154,242)]">Secure Access</p>
            <h3 className="font-semibold text-gray-500">Level 3 Encrypted</h3>
          </div>
          <div className="flex items-center flex-col justify-center gap-3">
            <button className="bg-green-300 mt-3 p-3 font-bold text-gray-800 rounded-sm w-full">
              Recent Saved Passwords
            </button>
            <div className="flex flex-col-reverse gap-2 mt-2 w-full ">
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
  );
};

export default Sidebar;
