 <template>
  <div class="mb-4">
    <label v-if="label" class="ml-4 block mb-1 font-medium text-gray-700">
      {{ label }}
    </label>
    <input
      class="ml-4 border-2 border-blue-400 px-2 py-1 rounded"
      :type="type"
      :name="name"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<script setup>
defineProps({
  type: { type: String, default: "text" },
  label: { type: String, default: "" },
  name: { type: String, default: "" },
  placeholder: { type: String, default: "" },
  modelValue: { type: String, default: "" }  
})

defineEmits(["update:modelValue"])  
</script>
