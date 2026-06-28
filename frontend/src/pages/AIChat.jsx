import { useState, useEffect, useRef } from "react";

import ChatSidebar from "../components/chat/ChatSidebar";
import ChatInput from "../components/chat/ChatInput";
import MessageBubble from "../components/chat/MessageBubble";
import TypingLoader from "../components/chat/TypingLoader";

import {
    sendMessage,
    getChat,
} from "../services/chatService";

function AIChat() {

    const [messages, setMessages] = useState([]);

    const [chatId, setChatId] = useState(null);

    const [loading, setLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({

            behavior: "smooth",

        });

    }, [messages, loading]);

    const handleSend = async (text) => {

        const userMessage = {

            role: "user",

            content: text,

        };

        setMessages((prev)=>[

            ...prev,

            userMessage

        ]);

        setLoading(true);

        try{

            const res = await sendMessage(

                text,

                chatId

            );

            setChatId(res.data._id);

            setMessages(res.data.messages);

        }

        catch(err){

            console.log(err);

        }

        finally{

            setLoading(false);

        }

    };

    const openChat = async(id)=>{

        try{

            const res = await getChat(id);

            setChatId(id);

            setMessages(res.data.messages);

        }

        catch(err){

            console.log(err);

        }

    };

    const newChat = ()=>{

        setChatId(null);

        setMessages([]);

    };

    return(

        <div className="flex h-[calc(100vh-80px)]">

            <ChatSidebar

                currentChat={chatId}

                onSelectChat={openChat}

                onNewChat={newChat}

            />

            <div className="flex-1 flex flex-col bg-[#030712]">

                <div className="flex-1 overflow-y-auto p-8">

                    {

                        messages.length===0 &&

                        <div className="flex justify-center items-center h-full">

                            <div className="text-center">

                                <h1 className="text-5xl font-bold">

                                    🤖 AI Teacher

                                </h1>

                                <p className="text-gray-400 mt-4">

                                    Ask Anything...

                                </p>

                            </div>

                        </div>

                    }

                    {

                        messages.map((msg,index)=>(

                            <MessageBubble

                                key={index}

                                role={msg.role}

                                content={msg.content}

                            />

                        ))

                    }

                    {

                        loading &&

                        <TypingLoader/>

                    }

                    <div ref={bottomRef}></div>

                </div>

                <ChatInput

                    onSend={handleSend}

                    loading={loading}

                />

            </div>

        </div>

    );

}

export default AIChat;