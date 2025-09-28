import React from 'react';
import banner from '../../assets/banner-main.png'

const Banner = () => {
    return (
        <div className="mt-10 rounded-2xl max-w-7xl mx-auto bg-[url('/bg-shadow.png')] bg-[#131313] text-center">
            <div>
                <img className='mx-auto pt-10' src={banner} alt="" />
            </div>
            <h1 className='text-white text-4xl mt-10 font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='text-white text-xl my-5 font-medium'>Beyond Boundaries Beyond Limits</p>
            <div className='border-1 border-amber-300 inline p-3 rounded-xl'>
                <button className="btn bg-[#E7FE29] my-10 text-[18px] p-5 border-none rounded-xl">Claim Free Credit</button>
            </div>
        </div>
    );
};

export default Banner;