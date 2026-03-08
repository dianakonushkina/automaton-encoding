<template>
  <button @click="handleClick">
    Изменить индексы
  </button>
</template>

<script setup>

const emit = defineEmits(["randomize"])

function handleClick(){
  emit("randomize") //отправляем событие рандомизации
}

</script>

<style scoped>

button{
  padding:10px 18px;
  font-size:16px;
  border:none;
  border-radius:8px;
  background:#df2d7d;
  color:white;
  cursor:pointer;
}

button:hover{
  background:#b9145e;
}

</style>