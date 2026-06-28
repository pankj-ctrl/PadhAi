import API from "../api/axios";

// Get All Notes
export const getMyNotes = async () => {
    const res = await API.get("/notes");
    return res.data;
};

// Get Single Note
export const getSingleNote = async (id) => {
    const res = await API.get(`/notes/${id}`);
    return res.data;
};

// Generate AI Notes
export const generateNotes = async (topicName) => {
    const res = await API.post("/notes/generate", {
        topicName,
    });

    return res.data;
};

// Delete Note
export const deleteNote = async (id) => {
    const res = await API.delete(`/notes/${id}`);
    return res.data;
};