import React from 'react';
import SelectedPlayer from './SelectedPlayer'



const SelectedPlayers = ({purchased}) => {

    return (
        <div className='max-w-7xl mx-auto  '>
           {
             purchased.map(player => <SelectedPlayer player={player} ></SelectedPlayer>)
           }

        </div>
    );
};

export default SelectedPlayers;