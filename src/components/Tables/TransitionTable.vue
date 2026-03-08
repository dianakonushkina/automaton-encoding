<template>

<div class="table-container">

<h2>Таблица переходов</h2>

<table>

<thead>

<tr>
<th>x / S</th>

<th v-for="s in sortedStates" :key="s.id">
S{{ s.index }}
</th>

</tr>

</thead>

<tbody>

<tr v-for="x in sortedInputs" :key="x.id">

<th>x{{ x.index }}</th>

<td v-for="s in sortedStates" :key="s.id">

<span v-if="getTransition(s.id,x.id)">
S{{ stateIndices[getTransition(s.id,x.id).to] }} /
y{{ outputIndices[getTransition(s.id,x.id).output] }}
</span>

<span v-else>
—
</span>

</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

import { computed } from "vue"

const props = defineProps({
states:Array,
inputs:Array,
transitions:Array,
stateIndices:Object,
outputIndices:Object
})

//сортировка состояний

const sortedStates = computed(()=>{
return [...props.states].sort((a,b)=>a.index-b.index)
})

//сортировка входов

const sortedInputs = computed(()=>{
return [...props.inputs].sort((a,b)=>a.index-b.index)
})

//поиск перехода

function getTransition(stateId,inputId){

return props.transitions.find(t=>
t.from===stateId && t.input===inputId
)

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

h2{
margin-bottom:10px;
}

</style>