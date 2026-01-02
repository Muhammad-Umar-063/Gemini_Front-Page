import React from "react";
import "./Main.css";
import { assets } from "../../assets/assets";

const Main = () => {
    return (
        <div>
            <div className="logo">
                <p>Gemini</p>
            </div>
            <div className="main-content">
                    <h1><img className="gemini-icon" src={assets.googleGeminiIcon} alt="" /> Hi Umar</h1>
                <p>Ready to make some holiday magic?</p>
                <div className="chat-box">
                    <div className="text">
                        <input className="input-area" type="text" id="chatbox" placeholder="Ask Gemini 3" />
                    </div>
                    <div className="icons-div">
                        <img className="send-icon" src={assets.micIcon} alt="" />
                        <img className="arrow-icon" src={assets.arrowDown} alt="" />
                        <img className="add-icon" src={assets.addIcon} alt="" />
                        <img className="tools-icon" src={assets.toolsIcon} alt="" />
                    </div>
                </div>
                    <div className="buttons">
                        <button className="image">Create image</button>
                        <button className="image">Write anything</button>
                        <button className="image">Help me learn</button>
                        <button className="image">Boost my day</button>
                    </div>
            </div>
        </div>
    );
};

export default Main;
