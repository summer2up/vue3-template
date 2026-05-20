<script setup lang="ts">
// import { ref, toRefs} from 'vue'

const props = defineProps({
  msg: {
    type: String,
    default: ''
  }
})
const info = ref('nihao')
const emit = defineEmits(['myClick', 'increase'])
const title = ref('title')
const firstName = defineModel('firstName')
const lastName = defineModel('lastName')
function update() {
  title.value = '三体'
  firstName.value = '夏'
  lastName.value = '天'
}
console.log('-----title', title.value)
function handleClick() {
  emit('myClick', info.value)
  emit('increase', ref('你好333'))
}
const [model,modifiers] = defineModel({
  set(value: string) {
    if (modifiers.capitalize) {
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
    return value
  }
})
console.log('-----model', modifiers)
</script>

<template>
<div>
  <!-- <div class="box bg-red-500"></div>
  <el-button type="success"><i-ep-SuccessFilled />Success</el-button>
  <el-button type="info"><i-ep-InfoFilled />Info</el-button>
  <el-button type="warning"><i-ep-WarningFilled />Warning</el-button>
  <el-button type="danger"><i-ep-WarnTriangleFilled />Danger</el-button>
  <el-button type="info"><svg-icon icon-class="circle"/>SVG 本地图标</el-button> -->
  <!-- <el-button type="primary" @click="counterStore.increment">增加</el-button>
  <div>
    <span> {{count}}</span> -->
    <el-button type="danger" @click="handleClick">123123123</el-button>
    <el-button @click="update">456456</el-button>
    <span >{{ model }}</span>
    <span> {{props.msg}}</span>
    <div class="mt-3">
      <el-input type="password" v-model="title"></el-input>

    </div>
    <!-- src/components/HelloWorld.vue -->
 <el-button type="info"><svg-icon icon-class="circle"/>SVG 本地图标</el-button>

</div>
</template>

<style lang="scss" scoped>
.read-the-docs {
  color: #888;
}
.box {
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
}
</style>
