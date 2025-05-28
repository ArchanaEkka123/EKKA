import React from "react";
import "./plan.scss";
import planData from "./planData";

const Plan = () => {
  return (
    <div className="plan_main">
      <div className="plan-sec">
        <div className="plan-heading">
          <div className="plan-content-holder  ">
            <h1 className="heading ">Choose Your Plan</h1>
            <p className="plan-sub-heading ">
              Whether you want to get organized, keep your personal life on
              track, or boost workplace productivity, Evernote has the right
              plan for you.
            </p>
          </div>
        </div>



        {/* <div  className="plan-card-holder ">
        <div className="card-plan bg-white border-b-amber-100">
          <p>Free</p>
          <h1 className="plan-price">$0</h1> 
          <p>Capture ideas and find them quickly</p>

          <div className="plan-card-content">
            <div>

            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            </div>
           
            <p>Sync unlimited devices</p>
            
          </div>
          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>10 GB monthly uploads
            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>200 MB max. note size
            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Sync unlimited devices</p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Customize Home dashboard and access extra widgets</p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Connect primary Google Calendar account
            </p>
            
          </div>
          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Add due dates, reminders, and notifications to your tasks
            </p>
            
          </div>

          <div className="plan-button-holder m-10 ">
            <button className="plan-button bg-gray-300">
            Get Started
              <img
                className="right-box-image  "
                src="/images/right-arrow.svg"
                alt="Description of the image"
                width={14}
                height={14}
              />
            </button>
          </div>
        </div>
        <div className="card-plan card-blue  bg-blue-900 border-b-amber-100 text-white">
          <p>Personal</p>
          <h1 className=" text-amber-200 plan-price">$11.99</h1> 
          <p>Keep home and family on track</p>
          <div className="plan-card-content"> 
            <div>

            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            </div>
           
            <p>Sync unlimited devices</p>
            
          </div>
          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>10 GB monthly uploads

            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>200 MB max. note size

            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Customize Home dashboard and access extra widgets</p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Connect primary Google Calendar account
            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Connect primary Google Calendar account
            </p>
            
          </div>
          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-yellow-Icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Add due dates, reminders, and notifications to your tasks
 
            </p>
            
          </div>

          <div className="plan-button-holder m-10 ">
            <button className="plan-button  bg-blue-500 text-white">
            Get Started
              <img
                className="right-box-image  "
                src="/images/right-arrow.svg"
                alt="Description of the image"
                width={14}
                height={14}
              />
            </button>
          </div>
        </div>
        <div className="card-plan bg-white border-b-amber-100 pt-20">
          <p>Organization</p>
          <h1 className="plan-price ">$49.99</h1> 
          <p>Capture ideas and find them quickly</p>

          <div className="plan-card-content">
            <div>

            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            </div>
           
            <p>Sync unlimited devices</p>
            
          </div>
          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>10 GB monthly uploads
            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>200 MB max. note size
            </p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Sync unlimited devices</p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Customize Home dashboard and access extra widgets</p>
            
          </div>

          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Connect primary Google Calendar account
            </p>
            
          </div>
          <div className="plan-card-content">
            <img
              className="right-box-image "
              src="/images/plan-icon.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
            <p>Add due dates, reminders, and notifications to your tasks
            </p>
            
          </div>

          <div className="plan-button-holder m-10 ">
            <button className="plan-button bg-gray-300">
            Get Started
              <img
                className="right-box-image  "
                src="/images/right-arrow.svg"
                alt="Description of the image"
                width={14}
                height={14}
              />
            </button>
          </div>
        </div>
        </div> */}
      <div className="plan-card-holder">
  {planData.map((plan, index) => (
    <div
      key={index}
      className={`card-plan ${plan.theme} border-b-amber-100 ${plan.textColor}`}
    >
      <p>{plan.name}</p>
      <h1 className={`plan-price ${plan.name === "Personal" ? "text-amber-200" : ""}`}>
        {plan.price}
      </h1>
      <p>{plan.description}</p>

      {plan.features.map((feature, i) => (
        <div className="plan-card-content" key={i}>
          <img
            className="right-box-image"
            src={plan.icon}
            alt="Feature Icon"
            width={14}
            height={14}
          />
          <p>{feature}</p>
        </div>
      ))}

      <div className="plan-button-holder m-10">
        <button className={`plan-button ${plan.buttonBg}`}>
          Get Started
          <img
            className="right-box-image"
            src="/images/right-arrow.svg"
            alt="Right Arrow"
            width={14}
            height={14}
          />
        </button>
      </div>
    </div>
  ))}
</div>

 
      </div>
    </div>
  );
};

export default Plan;
