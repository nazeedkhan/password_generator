import React from "react";

const Footer = () => {
  return (
    <>
      <div className="p-8 mt-8 flex justify-between bg-[#001921] max-[520px]:flex-col max-[520px]:gap-4">
        <p>© 2024 SentinelVault Security. AES-256 Bit Encrypted.</p>
        <div className="flex justify-center items-center gap-2 underline max-[520px]:justify-between">
          <a className="hover:text-green-500" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-green-500" href="#">
            FIPS Compliance
          </a>
          <a className="hover:text-green-500" href="#">
            Audit Logs
          </a>
        </div>
      </div>
    </>
  );
};

export default Footer;
