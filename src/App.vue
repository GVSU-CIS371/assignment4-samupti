<template>
  <div>
    <Beverage 
      :isIced="currentTemp === 'Cold'" 
      :base = "base"
      :creamer = "creamer"
      :syrup = "syrup"
      
      
    />
    <ul>
      <li>
        <template v-for="temp in temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>

      <li>
        <template v-for="drink in bases" :key="drink">
          <label>
            <input
              type="radio"
              name="base"
              :value="drink"
              v-model="base"
            />
            {{ drink.name }}
          </label>
        </template>
      </li>

      <li>
        <template v-for="item in syrups" :key="item">
          <label>
            <input
              type="radio"
              name="syrup"
              :value="item"
              v-model="syrup"
            />
            {{ item.name }}
          </label>
        </template>
      </li>

      <li>
        <template v-for="item in creamers" :key="item">
          <label>
            <input
              type="radio"
              name="creamer"
              :value="item"
              v-model="creamer"
            />
            {{ item.name }}
          </label>
        </template>
      </li>

    </ul>
  </div>
</template>

<script setup lang="ts">
import Beverage from "./components/Beverage.vue";
import { temps, currentTemp } from "./stores/beverage";
import { ref } from "vue";
import {bases, creamers, syrups, type BaseBeverageType, type CreamerType, type SyrupType} from "./stores/beverage";

const base = ref<BaseBeverageType>(bases.value[0]);
const creamer = ref<CreamerType>(creamers.value[0]);
const syrup = ref<SyrupType>(syrups.value[0]);
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}
ul {
  list-style: none;
}
</style>
