import React from 'react';

const Common = ({handleAvail,handleSelect,toggle,purchased}) => {

    return (
        <div className='max-w-7xl mx-auto flex justify-between my-10'>
            <h1 className='text-xl font-semibold'>{toggle?"Available Players":'Selected Players'}</h1>
            <div>
                <button onClick={handleAvail} className={`border-1 px-5 py-2 border-gray-300 rounded-l-2xl border-r-0 ${toggle && "bg-[#E7FE29]"}`}>Available </button>
                <button 
                onClick={handleSelect} 
                className={`border-1 px-5 py-2 border-gray-300 rounded-r-2xl border-l-0 ${toggle || "bg-[#E7FE29]"}`}
                >Selected ({purchased.length})</button>
            </div>
        </div>
    );
};

export default Common;