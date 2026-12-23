import "@/css/ServiceComponentsCss/InnerService/innerserviceabout.css"
import { PiSparkleFill } from "react-icons/pi";
import React from 'react';
export default function InnerServiceAbout(
   {
       heading="ancd",
       content="dsfsd"
   }
) {
    return (
        <div className="Innerservice-about">
            <div className="left-Innerservice-about">
                
                    <div className="about-icon" style={{paddingTop:"10px"}}>
                                 <PiSparkleFill size={16} color="#000"/>
                              </div>
                <h2 className="head-text">{heading}</h2>

            </div>
             <div className="right-Innerservice-about">
                <p className="paragraph-text">{content}</p>
             </div>

        </div>
    );
}