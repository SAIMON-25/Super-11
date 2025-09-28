import React, { useState } from "react";
import usr from '../../assets/user 1.png'
import flag from '../../assets/flag.png'



const Player = ({ player, handleSetBalance, handlePurchased}) => {

  const [isSelected, setIsSelected] = useState(false)

  const handleSelected = () =>{

    handleSetBalance(player.price)
    setIsSelected(true)
    handlePurchased(player)
  }

  return (
    <div className="card bg-base-100 shadow-md p-4">
      <figure>
        <img
          className="rounded-xl object-cover"
          src={player.image}
          alt=""
        />
      </figure>
      <div className="card-body">
        <div className="flex items-center gap-2 mb-3">
          <img src={usr} alt="" />
          <span className="text-lg font-semibold">{player.name}</span>
        </div>

        <div className=" flex justify-between items-center border-b-1 border-gray-200 pb-3 text-lg">
          <div className="flex gap-2 ">
            <img src={flag} alt="" />
            <span className="text-gray-400">{player.country}</span>
          </div>
          <div><p className="rounded-md px-3 py-1 bg-[#1313130D]">{player.role}</p></div>
        </div>
        <h1 className="text-lg font-semibold">Rating</h1>
        <div className="flex justify-between ">
          <h1>{player.battingStyle}</h1>
          <h1 className="text-gray-400">{player.bowlingStyle}</h1>
        </div>

        <div className="card-actions flex justify-between items-center mt-4">
          <h1>Price : {player.price}</h1>
          <button
            disabled={isSelected}
            onClick={handleSelected}
            className="btn rounded-xl bg-[#E7FE29]"
          >{isSelected ? 'Selected' : 'Choose Player'}</button>
        </div>
      </div>
    </div>
  );
};

export default Player;
