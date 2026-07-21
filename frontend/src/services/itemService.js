import api from "./api";


// Get all items
export const getAllItems = async()=>{

    const response = await api.get("/items");

    return response.data;

};


// Get available items
export const getAvailableItems = async()=>{

    const response = await api.get(
        "/items/available"
    );

    return response.data;

};


// Get single item
export const getItemById = async(id)=>{

    const response = await api.get(
        `/items/${id}`
    );

    return response.data;

};



// Add item
export const addItem = async(data)=>{

    const response = await api.post(
        "/items",
        data
    );

    return response.data;

};



// My uploaded items
export const getMyItems = async()=>{

    const response = await api.get(
        "/items/my"
    );

    return response.data;

};



// Search items
export const searchItems = async(keyword)=>{

    const response = await api.get(
        `/items/search?keyword=${keyword}`
    );

    return response.data;

};



// Category filter
export const getItemsByCategory = async(category)=>{

    const response = await api.get(
        `/items/category/${category}`
    );

    return response.data;

};