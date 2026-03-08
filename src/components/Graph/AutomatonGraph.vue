<template>
  <div class="graph">
    <svg viewBox="0 0 800 500">
      <!-- определения маркеров стрелок -->
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="8"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#111827" />
        </marker>
      </defs>

      <!-- переходы (сначала рисуем линии, чтобы они были под кружками) -->
      <g v-for="(t, index) in transitions" :key="index">
        <path
          :d="getTransitionPath(t.from, t.to)"
          class="transition"
          :class="{ 'self-loop': t.from === t.to }"
          marker-end="url(#arrowhead)"
        />
      </g>

      <!-- состояния (рисуем поверх линий) -->
      <g v-for="s in states" :key="s.id">
        <circle
          :cx="statePositions[s.id].x"
          :cy="statePositions[s.id].y"
          r="30"
          class="state"
        />
        
        <text
          :x="statePositions[s.id].x"
          :y="statePositions[s.id].y"
          class="state-label"
        >
          S{{ s.index }}
        </text>
      </g>

      <!-- метки переходов (рисуем поверх всего) -->
      <g v-for="(t, index) in transitions" :key="'label-' + index">
        <g :transform="getLabelTransform(t.from, t.to, t.from === t.to)">
          <rect
            x="-35"
            y="-12"
            width="70"
            height="22"
            rx="4"
            class="label-background"
          />
          <text class="transition-label">
            x{{ inputIndices[t.input] }} / y{{ outputIndices[t.output] }}
          </text>
        </g>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  states: Array,
  transitions: Array,
  inputIndices: Object,
  outputIndices: Object
})

// Расположение состояний для уникального графа
const statePositions = {
  A: { x: 200, y: 120 }, // верхний левый
  B: { x: 500, y: 120 }, // верхний правый
  C: { x: 650, y: 300 }, // правый
  D: { x: 400, y: 420 }, // нижний центральный
  E: { x: 150, y: 350 }  // левый нижний
}

// параметры кривых для каждого перехода
const curveParams = computed(() => {
  const params = {}
  
  props.transitions.forEach((t, index) => {
    const key = `${t.from}-${t.to}-${index}`
    
    // Определяем кривизну для разных пар вершин
    if (t.from === t.to) {
      // Самопереход у вершины C
      params[key] = {
        curve: 90,
        labelOffset: { x: 50, y: -30 }
      }
    } else {
      // Для разных пар вершин задаем разную кривизну
      const pair = `${t.from}-${t.to}`
      const reversePair = `${t.to}-${t.from}`
      
      // Проверяем, есть ли обратный переход
      const hasReverse = props.transitions.some(
        tr => tr.from === t.to && tr.to === t.from
      )
      
      if (hasReverse) {
        // Только для пары A-B есть обратный переход
        switch(pair) {
          case 'A-B':
            params[key] = { 
              curve: 60, 
              labelOffset: { x: 20, y: 25 }
            }
            break
          case 'B-A':
            params[key] = { 
              curve: 60, 
              labelOffset: { x: -20, y: -20 }
            }
            break
        }
      } else {
        // Для всех уникальных переходов
        switch(pair) {
          case 'B-C': 
            params[key] = { curve: 30, labelOffset: { x: 20, y: -10 } }
            break
          case 'C-D': 
            params[key] = { curve: -25, labelOffset: { x: 20, y: 70 } }
            break
          case 'D-E': 
            params[key] = { curve: -20, labelOffset: { x: -40, y: 60 } }
            break
          case 'E-A': 
            params[key] = { curve: 35, labelOffset: { x: -20, y: -10 } }
            break
          case 'B-D': 
            params[key] = { curve: 40, labelOffset: { x: 15, y: -15 } }
            break
          case 'D-A': 
            params[key] = { curve: 25, labelOffset: { x: 10, y: -20 } }
            break
          case 'E-C': 
            params[key] = { curve: 45, labelOffset: { x: -15, y: 5 } }
            break
          default:
            params[key] = { curve: 30, labelOffset: { x: 10, y: -10 } }
        }
      }
    }
  })
  
  return params
})

// функция для создания пути перехода
function getTransitionPath(fromId, toId) {
  const from = statePositions[fromId]
  const to = statePositions[toId]
  const radius = 30
  
  // для самоперехода создаем специальный путь
  if (fromId === toId) {
    const loopSize = 90
    // Для вершины C делаем петлю вправо
    const startX = from.x + radius * 0.7
    const startY = from.y - radius * 0.5
    const endX = from.x + radius * 0.7
    const endY = from.y + radius * 0.5
    const controlX = from.x + loopSize
    const controlY = from.y
    return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`
  }
  
  // находим параметры кривой для этого перехода
  let curveValue = 25 // значение по умолчанию
  const transitionIndex = props.transitions.findIndex(
    t => t.from === fromId && t.to === toId
  )
  const key = `${fromId}-${toId}-${transitionIndex}`
  if (curveParams.value[key]) {
    curveValue = curveParams.value[key].curve
  }
  
  // вычисляем направление вектора
  const dx = to.x - from.x
  const dy = to.y - from.y
  const distance = Math.hypot(dx, dy)
  
  // единичный вектор направления
  const ux = dx / distance
  const uy = dy / distance
  
  // начальная и конечная точки с учетом радиуса кружков
  const startX = from.x + ux * radius
  const startY = from.y + uy * radius
  const endX = to.x - ux * radius
  const endY = to.y - uy * radius
  
  // средняя точка
  const midX = (startX + endX) / 2
  const midY = (startY + endY) / 2
  
  // перпендикулярный вектор
  const perpX = -uy
  const perpY = ux
  
  // контрольная точка для квадратичной кривой Безье
  const controlX = midX + perpX * curveValue
  const controlY = midY + perpY * curveValue
  
  return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`
}

// функция для позиционирования метки перехода
function getLabelTransform(fromId, toId, isSelfLoop) {
  const from = statePositions[fromId]
  const to = statePositions[toId]
  
  if (isSelfLoop) {
    // для самоперехода у вершины C
    return `translate(${from.x + 70}, ${from.y - 30})`
  }
  
  // находим параметры смещения метки
  let labelOffset = { x: 0, y: -15 }
  const transitionIndex = props.transitions.findIndex(
    t => t.from === fromId && t.to === toId
  )
  const key = `${fromId}-${toId}-${transitionIndex}`
  if (curveParams.value[key]) {
    labelOffset = curveParams.value[key].labelOffset
  }
  
  // вычисляем точку для размещения метки (примерно на 40% пути)
  const dx = to.x - from.x
  const dy = to.y - from.y
  const distance = Math.hypot(dx, dy)
  
  const t = 0.4
  const x = from.x + dx * t
  const y = from.y + dy * t
  
  // добавляем смещение перпендикулярно направлению линии
  const ux = dx / distance
  const uy = dy / distance
  const perpX = -uy * 25
  const perpY = ux * 25
  
  return `translate(${x + perpX + labelOffset.x}, ${y + perpY + labelOffset.y})`
}
</script>

<style scoped>
.graph {
  margin-top: 30px;
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

svg {
  width: 100%;
  height: 500px;
}

.state {
  fill: #fdf2f8;
  stroke: #db2777;
  stroke-width: 2.5px;
  filter: drop-shadow(0 4px 6px rgba(219, 39, 119, 0.1));
  transition: filter 0.2s;
}

.state:hover {
  filter: drop-shadow(0 6px 8px rgba(219, 39, 119, 0.2));
}

.state-label {
  text-anchor: middle;
  dominant-baseline: middle;
  font-weight: 600;
  font-size: 16px;
  fill: #9d174d;
  pointer-events: none;
}

.transition {
  stroke: #374151;
  stroke-width: 2px;
  fill: none;
  transition: stroke 0.2s, stroke-width 0.2s;
}

.transition:hover {
  stroke: #db2777;
  stroke-width: 2.5px;
}

.transition.self-loop {
  stroke-dasharray: none;
}

.transition-label {
  font-size: 12px;
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: middle;
  fill: #1e293b;
  pointer-events: none;
}

.label-background {
  fill: white;
  fill-opacity: 0.98;
  stroke: #f9a8d4;
  stroke-width: 1.5px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.05));
}
</style>