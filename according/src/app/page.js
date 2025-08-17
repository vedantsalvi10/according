import Image from "next/image";
import Information from "./components/Information";
import { accordionData } from "./data";
export default function Home() {
  return (
    <>
      <div className="bg-[url(/himalaya.jpg)] bg-cover bg-center w-[100%] h-screen flex justify-center items-center"> 
                <div className="bg-white/50 w-[1000px] h-[90%] rounded-xl flex flex-col items-center gap-2 p-2"> 
                     <h1 className=" text-4xl text-[#000124] font-bold"> Mysteries Of The Himalyas </h1>
                    <div className="h-[90%] w-[80%] overflow-y-auto py-2 space-y-4">
            {accordionData.map((item, i) => (
              <Information key={i} data={item} />
            ))}
          </div>
      </div> 
    </div>
    </>
  );
}
