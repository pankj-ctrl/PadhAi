import API from "../api/axios";

// Send Message
export const sendMessage = async (message, chatId = null) => {
    const res = await API.post("/chat", {
        message,
        chatId,
    });

    return res.data;
};

// Chat History
export const getChats = async () => {
    const res = await API.get("/chat");
    return res.data;
};

// Single Chat
export const getChat = async (id) => {
    const res = await API.get(`/chat/${id}`);
    return res.data;
};

// Delete Chat
export const deleteChat = async (id) => {
    const res = await API.delete(`/chat/${id}`);
    return res.data;
};