import api from './axiosinterceptor'

export const boardApi = {
  // 등록: POST /board/reg
  register: (data) => api.post('/board/reg', data),
  // 목록 조회 : GET
  getList: () => api.get('/board/list'),
// 상세 조회 : GET
  getRead: (idx) => api.get(`/board/read/${idx}`),
// 수정: PUT
  update: (idx, data) => api.put(`/board/update/${idx}`, data),
}