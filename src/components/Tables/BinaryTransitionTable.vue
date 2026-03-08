<template>

<div class="table-container">

<h2>Таблица кодов переходов</h2>

<table>

<thead>

<tr>

<th v-for="i in inputBits" :key="'x'+i">
X{{ i }}
</th>

<th v-for="i in stateBits" :key="'Q'+i">
Q{{ i }}
</th>

<th v-for="i in stateBits" :key="'q'+i">
q{{ i }}
</th>

<th v-for="i in outputBits" :key="'y'+i">
Y{{ i }}
</th>

</tr>

</thead>

<tbody>

<tr v-for="(t,index) in transitions" :key="index">

<td v-for="bit in getInputBits(t)" :key="bit + Math.random()">
{{ bit }}
</td>

<td v-for="bit in getStateBits(t)" :key="bit + Math.random()">
{{ bit }}
</td>

<td v-for="bit in getNextStateBits(t)" :key="bit + Math.random()">
{{ bit }}
</td>

<td v-for="bit in getOutputBits(t)" :key="bit + Math.random()">
{{ bit }}
</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

const props = defineProps({
transitions:Array,
stateIndices:Object,
inputIndices:Object,
outputIndices:Object
})

//количество бит
function getBits(n){
return Math.ceil(Math.log2(n))
}

const stateBits = getBits(Object.keys(props.stateIndices).length)
const inputBits = getBits(Object.keys(props.inputIndices).length)
const outputBits = getBits(Object.keys(props.outputIndices).length)

//функция перевода в двоичный код
function toBinary(number,bits){

return number
.toString(2)
.padStart(bits,"0")
.split("")

}

//код входа

function getInputBits(t){

const index = props.inputIndices[t.input]

return toBinary(index,inputBits)

}

//код текущего состояния

function getStateBits(t){

const index = props.stateIndices[t.from]

return toBinary(index,stateBits)

}

//код следующего состояния

function getNextStateBits(t){

const index = props.stateIndices[t.to]

return toBinary(index,stateBits)

}

//код реакции

function getOutputBits(t){

const index = props.outputIndices[t.output]

return toBinary(index,outputBits)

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