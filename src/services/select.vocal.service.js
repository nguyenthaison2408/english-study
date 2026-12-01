import axiosInstance from '../utils/axios.config';


class selectVocalService {

    async getAllVoc() {
    const response = await axiosInstance.get('/vocals/');
    return response.data;
  }

  // Lấy bài viết theo ID
  async getVocById(id) {
    const response = await axiosInstance.get(`/vocals/${id}`);
    return response.data;
  }


     // Cập nhật voc
  async updatePost(id, vocData) {
    const response = await axiosInstance.put(`/vocals/${id}`, vocData);
    return response.data;
  }




//    // Tạo bài viết mới
//   async createPost(postData) {
//     const response = await axiosInstance.post('/posts/', postData);
//     return response.data;
//   }

//     // Cập nhật bài viết
//   async updatePost(id, postData) {
//     const response = await axiosInstance.put(`/posts/${id}`, postData);
//     return response.data;
//   }


//     // Xóa bài viết
//   async deletePost(id) {
//     const response = await axiosInstance.delete(`/posts/${id}`);
//     return response.data;
//   }

//     // Like bài viết
//   async likePost(id) {
//     const response = await axiosInstance.put(`/posts/like/${id}`);
//     return response.data;
//   }


//     // Like bài viết
//   async unlikePost(id) {
//     const response = await axiosInstance.post(`/posts/unlike/${id}`);
//     return response.data;
//   }


//     // Comment bài viết
//   async commentPost(id, comment) {

//      const commentData = {
//     content: comment, 
//   };
//     const response = await axiosInstance.post(`/posts/comments/${id}`,commentData);
//     return response.data;
//   }


//     // Xóa comment
//   async deleteComment(id) {
//     const response = await axiosInstance.delete(`/posts/comments/${id}`);
//     return response.data;
//   }
}
const service = new selectVocalService();
export default service;




