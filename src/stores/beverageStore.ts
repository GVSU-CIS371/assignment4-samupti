import { defineStore } from "pinia";
import tempretures from "../data/tempretures.json";
import bases from "../data/bases.json";
import creamers from "../data/creamers.json";
import syrups from "../data/syrups.json";

export type TemperatureType = string;

export type BaseBeverageType = {
 name: string;
 color: string;
};

export type CreamerType = {
 name: string;
 color: string;
};

export type SyrupType = {
 name: string;
 color: string;
};

export type BeverageRecipeType = {
 name: string;
 temp: TemperatureType;
 base: BaseBeverageType;
 creamer: CreamerType;
 syrup: SyrupType;
};

export const useBeverageStore = defineStore("BeverageStore", {
 state: () => ({
  temps: tempretures as TemperatureType[],
   currentTemp: tempretures[0] as TemperatureType,

   bases: bases as BaseBeverageType[],
   currBase: bases[0] as BaseBeverageType,

   creamers: creamers as CreamerType[],
   currCreamer: creamers[0] as CreamerType,

   syrups: syrups as SyrupType[],
   currSyrup: syrups[0] as SyrupType,

   bevName: "",
   beverages: [] as BeverageRecipeType[],
  }),

 actions: {
   makeBeverage() {
    const trimmedName = this.bevName.trim();

    if (!trimmedName) return;

    const newBeverage: BeverageRecipeType = {
     name: trimmedName,
     temp: this.currentTemp,
     base: this.currBase,
     creamer: this.currCreamer,
     syrup: this.currSyrup,
    };

    this.beverages.push(newBeverage);
    this.bevName = "";
  },

  showBeverage(beverage: BeverageRecipeType) {
   this.currentTemp = beverage.temp;
   this.currBase = beverage.base;
   this.currCreamer = beverage.creamer;
   this.currSyrup = beverage.syrup;
   this.bevName = beverage.name;
  },
 },

 persist: true,
});
