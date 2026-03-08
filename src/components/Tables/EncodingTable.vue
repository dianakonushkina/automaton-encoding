<template>

<div class="table-container">

<h2>Таблица кодировок</h2>

<table>

<tr>
<th>Обозначение</th>
<th>Бинарный код</th>
</tr>

<tr>
<th colspan="2" class="group">Входы</th>
</tr>

<tr v-for="x in sortedInputs" :key="x.id">
<td>x{{ x.index }}</td>
<td>{{ toBinary(x.index,inputBits) }}</td>
</tr>

<tr>
<th colspan="2" class="group">Состояния</th>
</tr>

<tr v-for="s in sortedStates" :key="s.id">
<td>S{{ s.index }}</td>
<td>{{ toBinary(s.index,stateBits) }}</td>
</tr>

<tr>
<th colspan="2" class="group">Реакции</th>
</tr>

<tr v-for="y in sortedOutputs" :key="y.id">
<td>y{{ y.index }}</td>
<td>{{ toBinary(y.index,outputBits) }}</td>
</tr>

</table>

</div>

</template>

<script setup>

import { computed } from "vue"

const props = defineProps({
states:Array,
inputs:Array,
outputs:Array
})

//количество бит для кодирования

function getBits(n){
return Math.ceil(Math.log2(n))
}

const stateBits = getBits(props.states.length)
const inputBits = getBits(props.inputs.length)
const outputBits = getBits(props.outputs.length)

//сортируем по индексу

const sortedStates = computed(()=>{
return [...props.states].sort((a,b)=>a.index-b.index)
})

const sortedInputs = computed(()=>{
return [...props.inputs].sort((a,b)=>a.index-b.index)
})

const sortedOutputs = computed(()=>{
return [...props.outputs].sort((a,b)=>a.index-b.index)
})

//перевод в двоичный код

function toBinary(number,bits){

return number
.toString(2)
.padStart(bits,"0")

}

</script>

<style scoped>

.table-container{
margin-top:40px;
}

table{
border-collapse:collapse;
width:100%;
}

th,td{
border:1px solid #ccc;
padding:8px;
text-align:center;
}

.group{
background:#f3f4f6;
}

h2{
margin-bottom:10px;
}

</style>