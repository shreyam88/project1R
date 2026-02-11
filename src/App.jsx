import React, { useState } from "react";
import Card from "./Components/Card";
import Navbar from "./Components/Navbar";

function App(){
   
const data = [
   {image:"https://images.unsplash.com/photo-1769425105570-b47c0b235933?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8",Name:"challenger",Artist:"harsh",Added:false},
   {image:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG11c2ljfGVufDB8fDB8fHww",Name:"subha",Artist:"arjit",Added:false},
   {image:"https://plus.unsplash.com/premium_photo-1661299213170-6ca8f722f906?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG11c2ljfGVufDB8fDB8fHww",Name:"brocode",Artist:"rock",Added:false},
   {image:"https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG11c2ljfGVufDB8fDB8fHww",Name:"hard",Artist:"tbsm",Added:false}
];
const[SongData, SetSongData ]= useState(data);
const handleClick = (index) => {
  SetSongData((prev)=>{
    return prev.map((item,itemindex) =>{
      if (itemindex===index)return {...item,Added:!item.Added}
      return item;
    })
  })
};


  return(
  <>
   <div className="w-full h-screen bg-zinc-300 ">
    <Navbar data={SongData}/>
    <div className="px-20 flex gap-7 mt-8 flex-wrap ">
      {SongData.map (( obj,index) =>(
        <Card data={obj} handleClick={handleClick} index={index} key={index}/>
      ))}
    </div>
   </div>
  </>
  ); 
}

export default App;