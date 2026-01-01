import axios from "axios";


 const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
});

// get method 
export const getPost = () => {
    return api.get("/posts");
}

//delete data

export const deletePosts = (id) => {
    return api.delete(`/posts/${id}`);
};

export const postData = (post) => {
    return api.post("/posts",post)
};

//put 
export const updateData = (id, post) =>{
    return api.put(`/posts/${id}`, post);
};


