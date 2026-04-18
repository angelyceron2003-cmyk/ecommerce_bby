import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/cat.png';

/*props is a container of all messages added*/

export function ChatMessage({message, sender}){  //--- shortcut 3
      //const {message, sender} = props;  --- shortcut 2
      //const message = props.message; --- shortcut 1
      //const sender = props.sender; --- shortcut 1

    /*
    if(sender === 'robot'){
      return( 
        <div>  
          <img src= "robot.png" width="50"/>
          {message}
        </div>
      );
    }
    */

      return(
        <div className={sender === 'user' 
          ? 'chat-message-user' 
          : 'chat-message-robot'
        }>  {/* div is a BLOCK alement so this info will be under ChatInput*/}
          {sender === 'robot' &&  (<img src= {RobotProfileImage}
          className= 'chat-message-profile'/>
        )}

          <div className='chat-message-text'>
          {message}
          </div>
          {sender === 'user' && (<img src={UserProfileImage}
          className = 'chat-message-profile' />
        )}
        </div>
      );
    }