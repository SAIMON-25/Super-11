import React from "react";
import navlogo from "../../assets/logo.png";
import coin from "../../assets/coin.png";

const Navbar = ({balance}) => {
  return (
    <div className="navbar bg-base-100 border-1 border-gray-200 rounded-xl max-w-7xl mx-auto">
      <div className="flex-1">
        <a className="">
          <img className="w-[60px]" src={navlogo} alt="" />
        </a>
      </div>
      <a className=" flex justify-center items-center gap-1 text-xl  p-2 border-gray-300 rounded-xl border-1">
        <span>{balance}</span>
        <span>coin</span>
        <img className="w-[20px] h-[20px]" src={coin} alt="" />
      </a>
    </div>
  );
};

export default Navbar;
