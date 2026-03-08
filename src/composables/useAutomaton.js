import { ref, computed } from "vue"

export function useAutomaton(){

//внутренние идентификаторы
const baseStates = ["A","B","C","D","E"]
const baseInputs = ["i1","i2","i3","i4"]
const baseOutputs = ["o1","o2","o3","o4","o5"]

//структура автомата - УНИКАЛЬНЫЙ ГРАФ С ОДНОЙ ЦИКЛИЧЕСКОЙ СВЯЗЬЮ
const transitions = ref([
  // Самопереход у вершины C
  { from: "C", to: "C", input: "i1", output: "o1" },
  
  // Единственная циклическая связь между A и B (две отдельные стрелки)
  { from: "A", to: "B", input: "i2", output: "o2" },
  { from: "B", to: "A", input: "i3", output: "o3" },
  
  // Уникальные переходы, связывающие все вершины в единую сеть
  { from: "B", to: "C", input: "i4", output: "o4" },  // B -> C
  { from: "C", to: "D", input: "i1", output: "o5" },  // C -> D
  { from: "D", to: "E", input: "i2", output: "o1" },  // D -> E
  { from: "E", to: "A", input: "i3", output: "o2" },  // E -> A (замыкает круг)
  
  // Дополнительные связи для большей связности
  { from: "B", to: "D", input: "i4", output: "o3" },  // B -> D (альтернативный путь)
  { from: "D", to: "A", input: "i1", output: "o4" },  // D -> A
  { from: "E", to: "C", input: "i2", output: "o5" }   // E -> C
])

//реактивные отображения индексов.
const stateIndices = ref({})
const inputIndices = ref({})
const outputIndices = ref({})

//функция перестановки индексов
function shuffle(array){

 const arr = [...array]

 for(let i=arr.length-1;i>0;i--){

  const j = Math.floor(Math.random()*(i+1))

  const temp = arr[i]
  arr[i] = arr[j]
  arr[j] = temp

 }

 return arr
}

//функция, которая создаёт отображение
function createIndexMap(ids){

 const indices = shuffle(
  Array.from({length:ids.length},(_,i)=>i)
 )

 const map = {}

 ids.forEach((id,index)=>{

  map[id] = indices[index]

 })

 return map
}

//функция рандомизации (основная)
function randomizeIndices(){

 stateIndices.value = createIndexMap(baseStates)

 inputIndices.value = createIndexMap(baseInputs)

 outputIndices.value = createIndexMap(baseOutputs)

}

randomizeIndices() //чтобы индексы существовали сразу

const states = computed(()=>{

 return baseStates.map(id=>({
  id,
  index: stateIndices.value[id]
 }))

})

const inputs = computed(()=>{

 return baseInputs.map(id=>({
  id,
  index: inputIndices.value[id]
 }))

})

const outputs = computed(()=>{

 return baseOutputs.map(id=>({
  id,
  index: outputIndices.value[id]
 }))

})

return{

 states,
 inputs,
 outputs,
 transitions,

 stateIndices,
 inputIndices,
 outputIndices,

 randomizeIndices

}

}