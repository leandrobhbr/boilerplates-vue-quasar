<template>
    <div style="max-width: 800px; width: 100%">
      <div class="q-pa-md modal-conteudo">
        <div class="text-right">
          <q-btn
            dense
            id="fecharModalTemplate"
            size="sm"
            color="primary"
            flat
            icon="close"
            v-close-popup
          />
        </div>
        <h1 class="text-h6" style="margin-top: -10px">TITULO MODAL</h1>
        CONTEUDO {{ objetoPassado }}
      </div>
    </div>
  </template>
  
  <script>
  import { defineComponent } from 'vue'
  
  export default defineComponent({
    name: 'ModalNome',
    props: ['objetoPassado'],
    setup() {
      return {}
    },
  })
  </script>
  