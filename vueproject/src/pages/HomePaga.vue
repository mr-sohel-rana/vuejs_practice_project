 

<template >
    <Home :name="s" :fun="notic"/> 
</template>


<script setup>
import Home from '../components/HomeCom.vue';
const s = "sohel rana"
const notic = () => {
    alert("component click")
 }
</script>