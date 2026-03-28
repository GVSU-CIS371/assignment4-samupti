<template>
  <div>
    <div id="beverage-container">
      <Beverage
        :isIced="beverageStore.currentTemp === 'Cold'"
        :base="beverageStore.currBase"
        :creamer="beverageStore.currCreamer"
        :syrup="beverageStore.currSyrup"
      />

      <ul>
        <li>
          <template v-for="temp in beverageStore.temps" :key="temp">
            <label>
              <input
                type="radio"
                name="temperature"
                :id="`r${temp}`"
                :value="temp"
                v-model="beverageStore.currentTemp"
              />
              {{ temp }}
            </label>
          </template>
        </li>

        <li>
          <template v-for="drink in beverageStore.bases" :key="drink.name">
            <label>
              <input
                type="radio"
                name="base"
                :value="drink"
                v-model="beverageStore.currBase"
              />
              {{ drink.name }}
            </label>
          </template>
        </li>

        <li>
          <template v-for="item in beverageStore.syrups" :key="item.name">
            <label>
              <input
                type="radio"
                name="syrup"
                :value="item"
                v-model="beverageStore.currSyrup"
              />
              {{ item.name }}
            </label>
          </template>
        </li>

        <li>
          <template v-for="item in beverageStore.creamers" :key="item.name">
            <label>
              <input
                type="radio"
                name="creamer"
                :value="item"
                v-model="beverageStore.currCreamer"
              />
              {{ item.name }}
            </label>
          </template>
        </li>
      </ul>

      <div class="make-beverage">
        <input
          type="text"
          placeholder="Beverage Name"
          v-model="beverageStore.bevName"
        />
        <button type="button" @click="beverageStore.makeBeverage()">
          🍺 Make Beverage
        </button>
      </div>

      <div class="saved-beverages" v-if="beverageStore.beverages.length">
        <template v-for="beverage in beverageStore.beverages" :key="beverage.name">
          <label>
            <input
              type="radio"
              name="saved-beverage"
              @change="beverageStore.showBeverage(beverage)"
            />
            {{ beverage.name }}
          </label>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";

const beverageStore = useBeverageStore();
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

.make-beverage {
  margin-top: 20px;
}

.saved-beverages {
  margin-top: 20px;
}
</style>
