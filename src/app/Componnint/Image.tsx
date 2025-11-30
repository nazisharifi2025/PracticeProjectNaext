"use client";
import { useEffect, useState } from "react";

function Image() {
  const list: { id: number;name: string; img: string }[] = [
    { id: 1, name : "girl" , img: "/imges/1.jpg" },
    { id: 2, name : "group" , img: "/imges/2.jpg" },
    { id: 3, name : "art" , img: "/imges/3.jpg" },
    { id: 4, name : "Houm" , img: "/imges/4.jpg" },
    { id: 5, name : "Bege" , img: "/imges/5.jpg" },
    { id: 6, name : "Sercel" , img: "/imges/6.jpg" },
  ];
  const [value , setvalue] = useState("");
//   useEffect(()=>{
  const filterList =  list.filter((item)=> item.name.toLocaleLowerCase().includes(value));
// },[value]);
  return (
    <div className="h-[80vh] w-[80%] flex flex-col justify-center items-center gap-4">
      <input type="text" value={value} placeholder="Search Imges....." onChange={(e)=> setvalue(e.target.value)} className="border rounded-full py-3 text-black bg-white outline-0 px-6 w-[70%]" />
      <div className="w-[80%] flex flex-wrap justify-center items-center gap-2">
        {filterList.map((item) => ( 
              <div key={item.id} className="h-[250px] border-8 border-white w-[250px]">
                <img src={item.img} alt="" className="h-full w-full" />
            </div>
        ))}
      </div>
    </div>
  );
}

export default Image;
