import { useState, useEffect } from 'react'
import { Chatbot } from 'supersimpledev';
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'


function App (){
     const [chatMessages, setChatMessages] = useState (JSON.parse(localStorage.getItem('messages')) || []);
      //coverted the chats into a state rather than a variable

      useEffect (() => {
         Chatbot.addResponses({
          'hey' : 'Hello! How can I help you?'
         })
      }, []);

      useEffect (() => {
        localStorage.setItem('messages', JSON.stringify(chatMessages));
      }, [chatMessages])
    

//const [chatMessages, setChatMessages] = array;
//const chatMessages = array[0];
//const setChatMessages = array [1]; 
//this function will update the data, done in this way makes it more efficient
    return(
      <div className='app-container'>
        {chatMessages.length === 0 && (
              <p className="welcome-message">
                Welcome to the chatbot project! Send a message using the textbox below.
              </p>
            )}
        <ChatMessages 
          chatMessages = {chatMessages}
        />
       <ChatInput 
          chatMessages = {chatMessages}
          setChatMessages = {setChatMessages}
        />
      </div>
    );
  }

  export default App