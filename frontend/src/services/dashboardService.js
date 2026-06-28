import API from "../api/axios";

export const getDashboard = async () => {

    const res = await API.get("/user/profile");

    return res.data;

};