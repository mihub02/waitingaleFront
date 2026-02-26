<template>
  <div v-if="post">
    <h2>게시글 상세 정보</h2>
    <hr />
    <div style="margin-bottom: 20px;">
      <p><strong>제목:</strong> {{ post.title }}</p>
      <p><strong>내용:</strong> {{ post.contents }}</p>
    </div>
    
    <button @click="$router.push('/board')">목록으로</button>
    <button @click="$router.push('/board/update/' + post.idx)">수정</button>
    <button @click="onDelete">삭제</button>
  </div>
  
  <div v-else>
    <p>게시글을 불러오는 중입니다...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { boardApi } from '@/plugins/board'

const route = useRoute()
const router = useRouter()
const post = ref(null)

onMounted(async () => {
  try {
    const res = await boardApi.getRead(route.params.idx)
    post.value = res.data
  } catch (error) {
    console.error('상세 정보 로드 실패:', error)
    alert('게시글을 찾을 수 없습니다.')
    router.push('/board')
  }
})

const onDelete = async () => {
  if (confirm('삭제할까요?')) {
    await boardApi.delete(route.params.idx)
    router.push('/board')
  }
}
</script>