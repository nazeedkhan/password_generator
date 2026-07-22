import React, { useEffect, useState } from "react";
import { FaRegCopy } from "react-icons/fa";
import { FaSave } from "react-icons/fa";
import { BsClipboardDataFill } from "react-icons/bs";
import { RxMixerHorizontal } from "react-icons/rx";
import Footer from "./Footer";

const Main = ({ savedPasswords, setSavedPasswords }) => {
  let securityLevel = 0;
  const [length, setLength] = useState(10);
  const [lowerCase, setLowerCase] = useState(true);
  const [upperCase, setUpperCase] = useState(false);
  const [addNumbers, setAddNumbers] = useState(false);
  const [addSymbol, setAddSymbol] = useState(false);
  const [security, setSecurity] = useState(0);
  const [strength, setStrength] = useState("weak");
  const [generatedPassword, setGeneratedPassword] = useState("");

  function generate_password() {
    let password = "";
    let str = "";
    lowerCase ? (str += "abcdefghijklmnopqrstuvwxyz") : "";
    upperCase ? (str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ") : "";
    addNumbers ? (str += "0123456789") : "";
    addSymbol ? (str += "@#$%^&*()-_!|><,.;:[]{}`~") : "";
    let currentIndex = 0;
    for (let i = 0; i < length; i++) {
      currentIndex = Math.floor(Math.random() * str.length);
      password += str.charAt(currentIndex).toString();
    }
    setGeneratedPassword(password);
  }
  useEffect(() => {
    length > 15 ? (securityLevel += 20) : (securityLevel += 0);
    lowerCase ? (securityLevel += 20) : (securityLevel += 0);
    upperCase ? (securityLevel += 20) : (securityLevel += 0);
    addNumbers ? (securityLevel += 20) : (securityLevel += 0);
    addSymbol ? (securityLevel += 20) : (securityLevel += 0);
    setSecurity(securityLevel);
    securityLevel >= 41 && securityLevel <= 80 && setStrength("moderate");
    securityLevel >= 81 && securityLevel <= 100 && setStrength("strong");
  }, [lowerCase, upperCase, addNumbers, addSymbol, length]);

  function copyPassword() {
    navigator.clipboard.writeText(generatedPassword);
    return;
  }

  function savePassword() {
    let obj = {
      password: generatedPassword,
    };
    setSavedPasswords((prevSaved) => [...prevSaved, obj]);
    return;
  }

  return (
    <>
      <div className="bg-[#051424] w-[75%] text-white max-[768px]:w-full">
        <button
          className="bg-green-300 m-4 p-3 font-bold text-gray-800 rounded-sm w-[full] hover:bg-green-400"
          onClick={generate_password}
        >
          Generate Password
        </button>

        {/* First Part */}
        <div className="bg-[#2d3345]  mx-4 mb-4 p-3 rounded-sm border my-4 ">
          <div className=" flex justify-between items-center max-[317px]:flex-col">
            <p className="text-sm text-gray-400 font-bold">
              Generated Secure Key
            </p>
            <div className="flex gap-2">
              <button
                className="flex gap-1 justify-center items-center bg-green-400 p-3 rounded-sm text-sm font-semibold text-gray-800 hover:bg-white hover:text-green-700 mb-3"
                onClick={copyPassword}
              >
                <FaRegCopy />
                COPY
              </button>
              <button
                className="flex gap-1 justify-center items-center bg-green-400 p-3 rounded-sm text-sm font-semibold text-gray-800 hover:bg-white hover:text-green-700 mb-3"
                onClick={savePassword}
              >
                <FaSave />
                SAVE
              </button>
            </div>
          </div>
          <div className="bg-[#051424]  border rounded-sm p-6 text-center border-gray-400 text-green-400 my-4">
            {generatedPassword.length == 0 ? (
              <div className="text-gray-700">Click On Generate Password</div>
            ) : (
              generatedPassword
            )}
          </div>
        </div>

        {/* Bottom Part */}

        <div className="flex mt-6 gap-3 max-[520px]:flex-col items-center ">
          <div className="bg-[#2d3345] w-[50vw] my-4 mr-1 ml-4 p-3 max-[520px]:mx-8 max-[520px]:w-[90%]  rounded-sm border h-full max-[520px]:h-full">
            <div className="flex justify-center items-center gap-2 text-[#c3d0ff] font-semibold my-3 text-xl">
              <RxMixerHorizontal />
              Configuration
            </div>

            <div className="my-8 mx-3">
              <div className="flex justify-between items-center text-sm">
                <p className="font-bold">Password Length</p>
                <p className="font-semibold bg-gray-500 py-1 px-4 rounded-sm mb-3">
                  {length}
                </p>
              </div>
              <input
                className="w-full bg-green-500"
                type="range"
                min={0}
                max={30}
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </div>

            <div className="flex gap-3 m-3 max-[700px]:flex-col">
              <div className="bg-gray-700 py-3 rounded-sm border border-gray-500 w-full flex gap-3 justify-between items-center text-semibold text-sm text-gray-300 px-6 hover:bg-gray-600">
                <label htmlFor="lowercase">Lowercase (abc)</label>
                <input
                  id="lowercase"
                  type="checkbox"
                  className="size-4"
                  onChange={(e) => setLowerCase(!lowerCase)}
                  defaultChecked
                />
              </div>
              <div className="bg-gray-700 py-3 rounded-sm border border-gray-500 w-full flex gap-3 justify-between items-center text-semibold text-sm text-gray-300 px-6 hover:bg-gray-600">
                <label htmlFor="uppercase">Uppercase (ABC)</label>
                <input
                  id="uppercase"
                  type="checkbox"
                  className="size-4"
                  onChange={(e) => setUpperCase(!upperCase)}
                  value={upperCase}
                />
              </div>
            </div>
            <div className="flex gap-3 m-3 max-[700px]:flex-col">
              <div className="bg-gray-700 py-3 rounded-sm border border-gray-500 w-full flex gap-3 justify-between items-center text-semibold text-sm text-gray-300 px-6 hover:bg-gray-600">
                <label htmlFor="numbers">Numbers (123)</label>
                <input
                  id="numbers"
                  type="checkbox"
                  className="size-4"
                  onChange={(e) => setAddNumbers(!addNumbers)}
                  value={addNumbers}
                />
              </div>
              <div className="bg-gray-700 py-3 rounded-sm border border-gray-500 w-full flex gap-3 justify-between items-center text-semibold text-sm text-gray-300 px-6 hover:bg-gray-600">
                <label htmlFor="specialcase">Symbols (@#$)</label>
                <input
                  id="specialcase"
                  type="checkbox"
                  className="size-4"
                  onChange={(e) => setAddSymbol(!addSymbol)}
                  value={addSymbol}
                />
              </div>
            </div>
          </div>

          <div className="bg-[#2d3345] my-4 mr-4 ml-1 p-3 rounded-sm border w-[50vw] max-[520px]:m-4 max-[520px]:w-[90%] h-full max-[520px]:h-full">
            <div className="flex justify-center items-center gap-2 text-[#c3d0ff] font-semibold my-3 text-xl">
              <BsClipboardDataFill className="text-green-400" />
              Security Analysis
            </div>
            <div className="my-8 mx-3">
              <div className="flex justify-between items-center text-sm">
                <p className="font-bold">Strength Level</p>
                <p className="font-semibold">{strength}</p>
              </div>
              <input
                className="w-full bg-green-500"
                type="range"
                min={0}
                max={100}
                value={security}
              />
            </div>
            <div className="bg-gray-700 p-3 rounded-sm border border-gray-500 mt-18 max-[700px]:mt-40">
              <p className="text-sm text-gray-300 font-semibold">
                Time to Crack (Estimated)
              </p>
              <h3 className="text-[#c3d0ff] font-bold text-xl">Seconds</h3>
              <p className="text-sm text-gray-400 font-semibold">
                Based on standard brute-force hardware.
              </p>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Main;
