<template>
  <div class="q-pa-md">
    <q-btn label="ABRIR MODAL" color="primary" @click="abrirModal()" />
    <q-dialog v-model="modalTemplate">
      <ModalTemplate :objetoPassado="objeto" />
    </q-dialog>
  </div>
</template>

<script>
import { ref } from 'vue'
import ModalTemplate from 'components/ModalTemplate.vue'

export default {
  components: {
    ModalTemplate,
  },
  setup() {
    const modalTemplate = ref(false)
    const objeto = ref(null)
    const abrirModal = () => {
      objeto.value = 'teste'
      modalTemplate.value = true
    }
    return {
      modalTemplate,
      objeto,
      abrirModal,
    }
  },
}
</script>
