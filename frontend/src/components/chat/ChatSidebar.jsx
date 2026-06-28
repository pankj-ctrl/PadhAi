import { useEffect, useState } from "react";
import { Plus, Trash2, MessageSquare } from "lucide-react";

import {
    getChats,
    deleteChat,
} from "../../services/chatService";

function ChatSidebar({

    currentChat,

    onSelectChat,

    onNewChat,

}) {

    const [chats, setChats] = useState([]);

    useEffect(() => {

        loadChats();

    }, []);

    const loadChats = async () => {

        try {

            const res = await getChats();

            setChats(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleDelete = async (id) => {

        const ok = window.confirm("Delete this chat?");

        if (!ok) return;

        try {

            await deleteChat(id);

            loadChats();

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="w-80 bg-[#111827] border-r border-gray-800 flex flex-col">

            {/* Header */}

            <div className="p-5">

                <button

                    onClick={onNewChat}

                    className="w-full bg-cyan-500 hover:bg-cyan-600 rounded-xl py-3 flex justify-center items-center gap-2 text-white font-semibold"

                >

                    <Plus size={18} />

                    New Chat

                </button>

            </div>

            {/* Chats */}

            <div className="flex-1 overflow-y-auto">

                {

                    chats.map((chat)=>(

                        <div

                            key={chat._id}

                            className={`

                            flex

                            items-center

                            justify-between

                            px-4

                            py-3

                            cursor-pointer

                            hover:bg-gray-800

                            transition

                            ${

                                currentChat===chat._id

                                ?

                                "bg-gray-800"

                                :

                                ""

                            }

                            `}

                            onClick={()=>onSelectChat(chat._id)}

                        >

                            <div className="flex items-center gap-3">

                                <MessageSquare

                                    size={18}

                                />

                                <span

                                    className="truncate"

                                >

                                    {chat.title}

                                </span>

                            </div>

                            <Trash2

                                size={18}

                                className="text-red-400 hover:text-red-500"

                                onClick={(e)=>{

                                    e.stopPropagation();

                                    handleDelete(chat._id);

                                }}

                            />

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default ChatSidebar;