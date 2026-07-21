import api from "./api";

// Create Borrow Request
export const createBorrowRequest = async (itemId) => {

    const response = await api.post("/requests", {
        itemId: itemId
    });

    return response.data;

};

// My Requests
export const getMyRequests = async () => {

    const response = await api.get("/requests/my");

    return response.data;

};

// Received Requests
export const getReceivedRequests = async () => {

    const response = await api.get("/requests/received");

    return response.data;

};

// Accept Request
export const acceptRequest = async (id) => {

    const response = await api.put(`/requests/${id}/accept`);

    return response.data;

};

// Reject Request
export const rejectRequest = async (id) => {

    const response = await api.put(`/requests/${id}/reject`);

    return response.data;

};

// Return Item
export const returnItem = async (id) => {

    const response = await api.put(`/requests/${id}/return`);

    return response.data;

};
// Borrow History
export const getBorrowHistory = async () => {

    const response = await api.get("/requests/history");

    return response.data;

};