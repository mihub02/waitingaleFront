import api from './axiosinterceptor'

export const boardApi = {
  // 등록: POST /board/reg
  register: (data) => api.post('/board/reg', data),
}