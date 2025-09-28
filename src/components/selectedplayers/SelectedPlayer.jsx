import React from "react";
import deleteicon from "../../assets/Frame.png";

const SelectedPlayer = ({ player }) => {
  return (
    <div className="border-1 border-gray-400 shadow-md mb-3 p-2 rounded-xl flex justify-between items-center">
      <div className="flex items-center">
        <div>
          <img
            className="w-[64px] h-[64px] rounded-2xl ml-3"
            src={player.image}
            alt=""
          />
        </div>
        <div className="ml-3">
          <h2 className="text-2xl font-bold">{player.name}</h2>
          <h2>{player.role}</h2>
        </div>
      </div>
      <div className="mr-5 cursor-pointer">
        <img src={deleteicon} alt="" />
      </div>
    </div>
  );
};

export default SelectedPlayer;
