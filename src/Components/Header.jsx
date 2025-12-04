import logo from "../assets/images/logo.png"
import { HiHome,
    HiMagnifyingGlass,
    HiStar,
    HiPlayCircle,
    HiTv } from "react-icons/hi2";
import { HiPlus,HiDotsVertical } from "react-icons/hi";
import HeaderItems from "./HeaderItems";
import { useState } from "react";
const Header = () => {
  const [toggle, setToggle] = useState(false);
      const menu=[
        {
            name:'HOME',
            icon:HiHome
        },
        {
            name:'SEARCH',
            icon:HiMagnifyingGlass
        },
        {
            name:'WATCH LIST',
            icon:HiPlus
        },
        {
            name:'ORIGINALS',
            icon:HiStar
        },
        {
            name:'MOVIES',
            icon:HiPlayCircle
        },
        {
            name:'SERIES',
            icon:HiTv
        }
    ]
  return (
    <div className="flex items-center justify-between p-5">
      <div className="flex gap-8 items-center">
       <img src={logo} alt="logo"  className="w-20 md:w-[115px] 
       object-cover"/>
     <div className="hidden md:flex gap-8 ">
       {
        menu.map((item) => (
          <HeaderItems name={item.name} Icon={item.icon} key={item.name}/>
        ))
       }
       </div>
     <div className="flex md:hidden gap-5 ">
       {
        menu.map((item, index) => index<3&& (
          <HeaderItems name={''} Icon={item.icon} key={item.name}/>
        ))
       }
       <div className="md:hidden" onClick={() => setToggle(!toggle)}>
         <HeaderItems name={''} Icon={HiDotsVertical}/>
        {toggle ? <div className="absolute mt-5 bg-[#121212] border border-gray-700 px-5 py-3 p-3"
        >
           {
        menu.map((item, index) => index>2&& (
          <HeaderItems name={item.name} Icon={item.icon} key={item.name}/>
        ))
       }
         </div> : null}
       </div>
       </div>
       </div>
       <img src="https://pbs.twimg.com/profile_images/1758419280289280000/b7JoAb6D_400x400.jpg"
        alt="dp"
        className="w-10 rounded-full" />
    </div>
  )
}


export default Header
