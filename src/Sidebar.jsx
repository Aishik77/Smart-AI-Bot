import React from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import { FaPlus } from "react-icons/fa6";
import { FaRegMessage } from "react-icons/fa6";
import {useState} from "react";
import{dataContext} from "./USERcontext";
import {useContext} from "react";

function Sidebar() {

    const[extend,setExtend]=useState(false);
    const{prevprompt,setprevprompt,setstartres,setfeature,handlesubmit}=useContext(dataContext);

  return (
    <div className='sidebar'>
      <GiHamburgerMenu id="ham"onClick={()=>{setExtend(prev=>!prev)}}/>
      <div className="newchat" onClick={()=>{
                setstartres(false);
                setfeature("chat");
               }} >
        <FaPlus/>
        {extend? <p>New Chat </p> :null}
        
      </div>

      
        {/* sidebar prompt show*/}
        {prevprompt.map((item,idx)=>{
            return(
            <div className="recent" key={idx}  onClick={() => handlesubmit(item)}>
        <FaRegMessage/>
      {extend?<span>{item.slice(0,15)+"..."} </span>: null}   {/*dont show the whole word use slice method to cut */}
      </div>
       ) })}
       

     
    </div>
  )
}

export default Sidebar
