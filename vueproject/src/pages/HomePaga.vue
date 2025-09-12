 
<template >
    <Home :name="s" :fun="notic"/> <br/>
   
    <button @click="submit"
    class=" border  m-5 px-5 bg-blue-300  rounded-full hover:bg-blue-600 hover:text-white
     transition duration-700 ease-in hover:shadow-2xl" >sohel</button>


    <div class="flex gap-4">
  <button @click="increase">+</button> <h1>{{ count }}</h1>  <button @click="descrease" >-</button>

    </div>
   
</template>


<script setup>
import { ref } from 'vue';
import Home from '../components/HomeCom.vue';
const s = "sohel rana"
const count=ref(0)
const notic = () => {
    alert("component click")
}
const submit = () => {
    alert('button click')
}

const increase = () => {
    count.value=count.value+1
 }
const descrease = () => {
    count.value=count.value-1
 }
</script>