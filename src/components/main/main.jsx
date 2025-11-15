import React from 'react'
import './main.css'
import {assets} from '../../assets/assets'


const main = () => {
  return (

      <div className="main">
        <div className="nav">
            <p>Gemini</p>
            <img src={assets.user_icon} alt="" />
        </div>

        <div className="main-container">
          <div className="greet">
            <p><span>Hello, Akshay</span></p>
            <p>How can i help you!</p>
          </div>

          <div className="cards">
            <div className="card">
              <p>Suggest some Better Trip planner</p>
              <img src={assets.compass_icon} alt="" />
            </div>

            <div className="card">
              <p>Suggest some Better  Courses for fullstack</p>
              <img src={assets.bulb_icon} alt="" />
            </div>

            <div className="card">
              <p>Brainstorm team bonding activities</p>
              <img src={assets.message_icon} alt="" />
            </div>

            <div className="card">
              <p>Suggest some Better AI Coding platform</p>
              <img src={assets.code_icon} alt="" />
            </div>

          </div>

          <div className="main-bottom">
            <div className="search-box">
              <input type="text " placeholder='Enter a prompt here...' />
              <div>
                <img src={assets.gallery_icon} alt="" />
                <img src={assets.mic_icon} alt="" />
                <img src={assets.send_icon} alt="" />
              </div>
            </div>

            <p className="bottom-info">
              Gemini may produce inaccurate or offensive responses that do not reflect the views of Google.
            </p>
          </div>
        </div>
      </div>
 
  )
}

export default main
