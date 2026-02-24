import api from './axiosinterceptor'

export const boardApi = {
  // 등록: POST /board/reg
  register: (data) => api.post('/board/reg', data),
  // 목록 조회 : GET
  getList: () => api.get('/board/list'),
}