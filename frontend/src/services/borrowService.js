import api from "./api";

export const getBorrowHistory = async () => {

    const response = await api.get("/requests/history");

    return response.data;

};