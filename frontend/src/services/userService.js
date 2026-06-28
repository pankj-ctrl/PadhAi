import API from "../api/axios";

export const getProfile = async () => {

    const res = await API.get("/user/profile");

    return res.data;

};

export const updateProfile = async (name) => {

    const res = await API.put("/user/profile", {
        name,
    });

    return res.data;

};