import { useRef,  useEffect } from 'react';
import { ChatMessage } from './ChatMessage';


function ChatMessages ({chatMessages}) {
      const chatMessagesRef = useRef(null);  //saves and HTML element from the component

      useEffect(() => {    //useEffects creates and runs a component multipletimes

        const containerElem = 
        chatMessagesRef.current; //code runs first and then this mone runs
        if(containerElem){
          containerElem.scrollTop = containerElem.scrollHeight;
        }

      }, [chatMessages]); //empty array will run the component only once 
                         // chat messages= will run the fuction everytime chatmessages data changes
                         //this will avoid running the function too amny times 
    return(
      <div
      className= 'chat-message-container'
      ref={chatMessagesRef} 
      >
         {chatMessages.map((chatMessage) => {
       return( 
        <ChatMessage 
          message = {chatMessage.message}
          sender = {chatMessage.sender} 
          key = {chatMessage.id}
        />
       );
     })}
    </div>
     );
    }

    export default ChatMessages;