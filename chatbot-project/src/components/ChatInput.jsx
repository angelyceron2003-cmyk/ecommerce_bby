 import { useState} from 'react'
 import { Chatbot } from 'supersimpledev';

 
 export function ChatInput({chatMessages, setChatMessages}){
      const [inputText, saveInputText] = useState ('');
             //saver     updater

      const [isLoading, setIsLoading] = useState (false);      

      function SaveInputText (event) {
        saveInputText( event.target.value);
      }

      async  function SendMessage () { //this will work as .push
       if (isLoading || inputText === '') {
            return;
          }

          // Set isLoading to true at the start, and set it to
          // false after everything is done.
          setIsLoading(true);

        const newChatMessage = [
        ... chatMessages, //... means a copy of chatmessages array
        {
          message: inputText,
          sender: 'user',
          id: crypto.randomUUID()
        }
      ];
       setChatMessages([
            ...newChatMessage,
            // This creates a temporary Loading... message.
            // Because we don't save this message in newChatMessages,
            // it will be remove later, when we add the response.
            {
             message: <img src="loading-spinner.gif" className="loading-spinner" />,
              sender: 'robot',
              id: crypto.randomUUID()
            }
          ]);
        
      const response =  await Chatbot.getResponseAsync (inputText);
      setChatMessages([
        ... newChatMessage, //... means a copy of chatmessages array
        {
          message: response,
          sender: 'robot',
          id: crypto.randomUUID()
          }
      ]);

      saveInputText ('');

      setIsLoading(false);
      }

      function HandleKeyDown (event) { if (event.key === 'Enter') 
       {SendMessage ();
    } else if (event.key === 'Escape') {
        saveInputText ('');
    }
  }

  function emptyChat (){
   setChatMessages ([]);
  }
      return( 
      <div className= 'class-input-container'>
        <input 
          placeholder=" Send a message to Chatbot" 
          size="30" 
          //this event runs a function when we change the text inside an input:
          onChange = {SaveInputText}
          onKeyDown = {HandleKeyDown}
          value = {inputText}
          className= 'chat-input'
        />
        <button
          onClick = {SendMessage}
          className = 'send-button'
        >Send</button>

        <button 
          onClick =  {emptyChat}>
          Clear
        </button>
      </div>
        );
    }