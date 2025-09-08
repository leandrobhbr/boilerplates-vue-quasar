<template>
  <div class="q-pa-md">
    <NomeComponente :objetoPassado="objeto" />
  </div>
</template>

<script>
import { ref } from 'vue'
import NomeComponente from 'components/NomeComponente.vue'
export default {
  components: {
    NomeComponente
  },
  setup () {
    const modalTemplate = ref(false)
    const objeto = ref(null)
    const abrirModal = () => {
      objeto.value = 'teste'
      modalTemplate.value = true
    }
    return {
      modalTemplate,
      objeto,
      abrirModal
    }
  }
}
</script>
