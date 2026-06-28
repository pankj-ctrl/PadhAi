import API from "../api/axios";

export const uploadPDF = async (file) => {

    const formData = new FormData();

    formData.append("pdf", file);

    const res = await API.post(

        "/pdf/upload",

        formData,

        {

            headers: {

                "Content-Type":

                    "multipart/form-data",

            },

        }

    );

    return res.data;

};