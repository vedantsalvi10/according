"use client";

import { useState } from "react";

const Information = ({data}) => {
  const [active,setActive] = useState(false)
  return (
    <div className="w-[80%] rounded-lg bg-[#000124]/60">
      <div className="bg-[#000124] p-2 flex justify-between items-center rounded-xl" >
        <p className="text-lg font-semibold text-white ">
          {data.title}
        </p>
        <button className=" bg-white rounded-4xl px-2 text-[#000124] " onClick={()=>setActive(!active)}>
          {active? "-": "+"}
        </button>
      </div>
      { active &&
      <div className="text-white p-3 ">
        {data.description}
      </div>
}
    </div>
  );
};

export default Information;