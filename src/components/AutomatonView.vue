<template>
  <div class="layout">

    <RandomizeButton @randomize="randomizeIndices" />

    <AutomatonGraph
      :states="states"
      :transitions="transitions"
      :inputIndices="inputIndices"
      :outputIndices="outputIndices"
    />

    <BinaryTransitionTable
      :transitions="transitions"
      :stateIndices="stateIndices"
      :inputIndices="inputIndices"
      :outputIndices="outputIndices"
    />

    <TransitionTable
      :states="states"
      :inputs="inputs"
      :transitions="transitions"
      :stateIndices="stateIndices"
      :outputIndices="outputIndices"
    />

    <EncodingTable
      :states="states"
      :inputs="inputs"
      :outputs="outputs"
    />

  </div>
</template>

<script setup>

import RandomizeButton from "./Controls/RandomizeButton.vue"
import AutomatonGraph from "./Graph/AutomatonGraph.vue"
import EncodingTable from "./tables/EncodingTable.vue"
import TransitionTable from "./tables/TransitionTable.vue"
import BinaryTransitionTable from "./tables/BinaryTransitionTable.vue"

import { useAutomaton } from "../composables/useAutomaton"

const {
 states,
 inputs,
 outputs,
 transitions,
 randomizeIndices,
 inputIndices,
 outputIndices,
 stateIndices
} = useAutomaton()

</script>

<style>

.layout{
  max-width:900px;
  margin:auto;
}

</style>