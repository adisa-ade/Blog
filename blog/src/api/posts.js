import axios from "axios";

// FETCH ALL POSTS
export const getPosts = async () => {
  const { data } = await axios.get("https://api.oluwasetemi.dev/posts");
  return Array.isArray(data.data) ? data.data : data.data.data;
};

// FETCH A PARTICULAR POST USING IT ID
export const getPostsId = async (id) => {
  const { data } = await axios.get(`https://api.oluwasetemi.dev/posts/${id}`);
  
  if (data.data) {
    return Array.isArray(data.data) ? data.data[0] : data.data;
  }
  return data;
  
};
