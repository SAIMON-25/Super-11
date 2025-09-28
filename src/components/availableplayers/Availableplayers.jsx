
import React, { use } from 'react';
import Player from './Player';


const Availableplayers = ({playerPromise,handleSetBalance,handlePurchased}) => {
    const players = use(playerPromise);
    // console.log(players);
    
    return (
        <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 '>
            {
                players.map(player => 
                <Player 
                    key={player.id} 
                    player={player} 
                    handleSetBalance={handleSetBalance}
                    handlePurchased={handlePurchased}
                    ></Player>)
            }
        </div>
    );
};

export default Availableplayers;