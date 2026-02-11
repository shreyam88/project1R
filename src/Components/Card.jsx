import React from 'react';

const Card = ({data, handleClick,index}) => {
    const {image,Name,Artist,Added}=data;
    return (
        <div className='w-60 bg-zinc-100 p-4 rounded-md flex gap-3 pb-16 relative mt-6'>
        <div className='w-20 h-20 bg-orange-600 rounded-md overflow-hidden'>
            <img  className='w-full h-full object-cover'  src={image} alt="" />
        </div>
        <div className=''>
            <h3 className='text-xl leading-none font-semibold'>{Name}</h3>
            <h6 className='text-sm'>{Artist}</h6>
        </div>
        <button onClick={()=>handleClick(index)} className={`px-4 py-3 whitespace-nowrap ${Added === false ? "bg-orange-600" : "bg-teal-700"} absolute text-white bottom-2 left-1/2 -translate-x-1/2 translate-y-1/2 text-xs rounded-full`}>{Added === false ? "Add To Fav" : "Added"}</button>
        </div>
    );
}

export default Card;
