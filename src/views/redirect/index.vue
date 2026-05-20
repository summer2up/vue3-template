<template>
  <div>
    redirect Component
  </div>
</template>

<script setup>
import {useROute, useRouter} from 'vue-router'
const route = useRoute()
const router = useRouter()

const {params, query} = route
const {path} = params

router.replace({path: '/' + path, query})
</script>

<style lang="scss" scoped>

</style>