<template>
  <Home :name="s" :fun="notic" /> <br />

  <!-- Normal button -->
  <button
    @click="submit"
    class="border m-5 px-5 bg-blue-300 rounded-full hover:bg-blue-600 hover:text-white transition duration-700 ease-in hover:shadow-2xl"
  >
    sohel
  </button>

  <!-- Counter -->
  <div class="flex gap-4">
    <button @click="increase(10)">+</button>
    <h1>{{ count }}</h1>
    <button @click="descrease">-</button>
  </div>

  <!-- Text input -->
  <input
    class="ml-10 border-2 p-1 border-blue-500"
    type="text"
    name="name"
    v-model="name"
  />
  <h1>{{ name }}</h1>

  <!-- Select -->
  <select v-model="selectName" class="m-10" name="name" id="">
    <option value="" :disabled="disabled">select options</option>
    <option value="1">sohel</option>
    <option value="2">sohel2</option>
    <option value="3">sohel 3</option>
  </select>
  {{ selectName }}

  <!-- ✅ Custom styled checkboxes -->
  <input
    class="ml-10 checkbox-red"
    type="checkbox"
    name="one"
    value="sohel"
    v-model="check"
  />
  <input
    class="ml-10 checkbox-blue"
    type="checkbox"
    value="rana"
    name="two"
    v-model="check"
  />
  <input
    class="ml-10 checkbox-green"
    type="checkbox"
    value="sr"
    name="three"
    v-model="check"
  />
  <h1>{{ check }}</h1>

  <!-- Text input -->
  <InputField
    label="Enter Name"
    name="sohel"
    placeholder="Enter your name"
    v-model="name1"
  />
  <h1>name {{ name1 }}</h1>

  <div>
    <ul>
      <li v-for="(item, i) in options" :key="i">
        <div v-if="item.id ===1">sohel</div>
        <div v-else>
          {{ item.value }}
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Home from "../components/HomeCom.vue";
import InputField from "../components/InputField.vue";
const s = "sohel rana";
const count = ref(0);
const notic = () => {
  alert("component click");
};
const submit = () => {
  alert("button click");
};

const increase = (item) => {
  count.value = count.value + 1 + item;
};
const descrease = () => {
  count.value = count.value - 1;
};

const name1 = ref("");
const name = ref("");
const selectName = ref("");
const check = ref([]);

const options = [
  {
    id: 1,
    value: "sohgfgfgfgfgfgel",
  },
  {
    id: 2,
    value: "sogfghel",
  },
  {
    id: 3,
    value: "gfg",
  },
];
</script>

<style scoped>
input[type="checkbox"] {
  appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid #555;
  border-radius: 4px;
  cursor: pointer;
  position: relative;
}

input[type="checkbox"]:checked::after {
  content: "✔";
  position: absolute;
  top: -2px;
  left: 3px;
  font-size: 16px;
  color: whi te;
}

/* ✅ Custom checkbox colors */
.checkbox-red:checked {
  background-color: red;
  border-color: red;
}

.checkbox-blue:checked {
  background-color: blue;
  border-color: blue;
}

.checkbox-green:checked {
  background-color: green;
  border-color: green;
}
</style>
