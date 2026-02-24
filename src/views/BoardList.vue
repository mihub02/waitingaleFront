<template>
  <div>
    <h2>게시판 목록</h2>
    <ul>
    <li v-for="item in list" :key="item.idx">
        {{ item.idx }} | 
        <router-link :to="'/board/' + item.idx">{{ item.title }}</router-link>
    </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { boardApi } from '@/plugins/board'

const list = ref([])

onMounted(async () => {
  const res = await boardApi.getList()
  list.value = res.data
})
</script>