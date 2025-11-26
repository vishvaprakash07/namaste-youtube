import ChatMessage from "./ChatMessage";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomName, generateRandomWords } from "../utils/helpers";

const LiveChat = () => {

  const dispatch = useDispatch();
  const [liveMessage, setLiveMessage] = useState("");

  const messages = useSelector((store => store.chat.messages));

  useEffect(() => {
    const interval = setInterval(() =>{
        dispatch(addMessage({
            name: generateRandomName(),
            message: generateRandomWords(7)
        }))
    }, 2000);

    return () => clearInterval(interval);
  }, []);


  return (
    <>
      <div className="w-full h-[600px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse">
        {messages.map((m, i) => (
          <ChatMessage key={i} name={m.name} message={m.message} />
        ))}
      </div>
      <form className="w-full p-2 ml-2 border flex border-black rounded-lg mt-2"
        onSubmit={(e) => {
                e.preventDefault();
                dispatch(addMessage({
                    name: "Vishva Reddy",
                    message: liveMessage
                }));
                setLiveMessage("");
        }}>
         <input className="px-2 m-2 w-full border border-gray-400 rounded-lg" value={liveMessage} onChange={(e) => setLiveMessage(e.target.value)} type="text"/>
         <button className="mx-2 px-2 bg-green-200 rounded-lg">Send</button>
      </form>
    </>
  );
}

export default LiveChat;