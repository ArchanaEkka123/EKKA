import React from "react";
import "./clients.scss";
import clientsData from "./clientsData.jsx";

const Clients = () => {
  return (
    <div className="clients_main">
      <div className="clients-sec">
        <div className="clients-heading">
          <div className="content-holder  ">
            <h1 className="heading ">What Our Clients Says</h1>
          </div>
        </div>
        <div className="clients-card-holder">
          {clientsData.map((client) => (
            <div
              key={client.id}
              className={`clients-card p-5 ${client.bgColor} border-b-amber-100 ${client.textColor}`}
            >
             
            <div className="client-info">
                <img
                  className="right-box-image"
                  src={client.avatar}
                  alt="Avatar"
                  width={95}
                  height={95}
                />
                <div className="fav-content-right">
                  <h3 className="text-2xl">{client.name}</h3>
                  <p>{client.title}</p>
                </div>
                
              </div>

              <div className="underline"></div>

               <div className="client-info"> <p className="pr-15">{client.description}</p></div>
  
             

            </div>
          ))}
        </div>

        <div className="dot-box">
          <div className="dot bg-blue-300 ">
          </div>
          <div className="dot bg-blue-900 ">
          </div>
          <div className="dot bg-blue-300 ">
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;
