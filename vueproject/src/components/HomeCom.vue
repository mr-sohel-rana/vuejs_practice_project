<template>
    <h1 class="text-center text-red-500 text-3xl">{{ name }}</h1>
    <button @click="fun">click me</button>
</template>
<script setup>
defineProps({
    name: { type: String, requirde: true },
    fun:{type:Function}
    
})
</script>