<template>
  <div class="px-[15px] flex items-center justify-center color-[var(--el-text-color-regular)]"
   @click="toggleClick"
  >
    <svg-icon 
      class="hamburger"
      :class="{'is-active':isActive}"
      icon-class="collapse"
    />
  </div>
</template>

<script setup lang="ts">
defineProps({
  isActive:{
    type: Boolean,
    default: false,
    required: true
  }
})

const emit = defineEmits(["toggleClick"])
function toggleClick(){
  emit("toggleClick")
}
</script>

<style lang='scss' scoped>
.hamburger {
  vertical-align: middle;
  cursor: pointer;
  transform: scale(-1)
}

.hamburger.is-active {
  transform: scaleX(1);
}
</style>