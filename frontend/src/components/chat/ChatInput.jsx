import { useState } from "react";

function ChatInput({ onSend, loading }) {

    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        onSend(message);

        setMessage("");

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="flex gap-3 p-5 border-t border-gray-700"
        >

            <input
                disabled={loading}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask AI Teacher..."
                className="flex-1 bg-[#111827] rounded-xl p-4 outline-none border border-gray-700"
            />

            <button
                disabled={loading}
                className="bg-cyan-500 hover:bg-cyan-600 px-6 rounded-xl"
            >
                {loading ? "..." : "Send"}
            </button>

        </form>

    );

}

export default ChatInput;