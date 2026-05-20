<template>
    <div class="page-container">
    <div class="pic-404">
      <img class="pic-404__parent" src="" alt="404" />
      <img
        class="pic-404__child left"
        src=""
        alt="404"
      />
    </div>
    <div class="bullshit">
      <div class="bullshit__oops">OOPS!</div>
      <div class="bullshit__info">
        All rights reserved
        <a
          style="color: #20a0ff"
          href="https://wallstreetcn.com"
          target="_blank"
          >wallstreetcn</a
        >
      </div>
      <div class="bullshit__headline">
        The webmaster said that you can not enter this page...
      </div>
      <div class="bullshit__info">
        Please check that the URL you entered is correct, or click the button
        below to return to the homepage.
      </div>
      <a href="#" class="bullshit__return-home" @click.prevent="back">
        Back to home
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import {useRouter} from 'vue-router'
defineOptions({
  name: "Page404"
})

const router = useRouter()
function back() {
  router.back()
}
</script>

<style scoped>

</style>