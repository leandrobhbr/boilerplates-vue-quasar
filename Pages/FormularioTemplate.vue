<template>
<div class="q-pa-md">
  <b class="q-py-md">Titulo</b>
  <q-form
    @submit="formSubmit()"
    @validation-error="validacaoFormTemplate()"
    @reset="resetFormTemplate()"
    ref="formTemplate"
    id="formTemplate"
  >
    <div class="row q-mt-md">
      <div class="col-12 q-px-md col-md-4">
        <q-input
          dense
          outlined
          v-model="formTemplate.usuario"
          label="Usuário *"
          stack-label
          lazy-rules
          :rules="[(val) => (val && val.length > 0) || 'Informação obrigatória']"
        >
          <template v-slot:prepend>
            <q-icon name="person" />
          </template>
        </q-input>
      </div>
      <div class="col-12 q-px-md col-md-8">
        <q-input
          dense
          outlined
          v-model="formTemplate.usuario"
          label="E-mail *"
          stack-label
          lazy-rules
          :rules="[(val) => (val && val.length > 0) || 'Informação obrigatória']"
        >
          <template v-slot:prepend>
            <q-icon name="mail" />
          </template>
        </q-input>
      </div>
      <div class="col-12 q-px-md col-md-4">
        <q-btn
          v-if="!formTemplate.id"
          class="full-width"
          color="primary"
          icon="assignment_ind"
          label="Cadastrar"
          no-caps
          type="submit"
        ></q-btn>
        <q-btn
          v-if="formTemplate.id"
          class="full-width"
          color="primary"
          icon="assignment_ind"
          label="Atualizar"
          no-caps
          type="submit"
        ></q-btn>
      </div>
    </div>
  </q-form>
  </div>
</template>
<script>
import { ref, onMounted, inject } from 'vue'
import { storeTemplate } from 'src/stores/storeTemplate'
export default {
  components: {
  },
  setup() {
    const utils = inject('utils')
    const $storeTemplate = storeTemplate()
    const formTemplate = ref({
      id: '',
      usuario: '',
      email: '',
    })
    const formSubmit = async () => {
      if (formTemplate.value.id) {
        atualizar()
      } else {
        cadastrar()
      }
    }
    const cadastrar = async () => {
      const payload = {
        siglatb_login: formTemplate.value.usuario,
        siglatb_email: formTemplate.value.email,
      }
      $storeTemplate.cadastrar(payload).then((res) => {
        if (res.status === 200) {
          utils.mensagemSucesso(res.message)
          resetFormTemplate()
        } else {
          utils.mensagemErro('Erro ao cadastrar dados, verifique os dados informados.', res)
        }
      })
    }
    const atualizar = async () => {
      const payload = {
        id: formTemplate.value.id,
        siglatb_login: formTemplate.value.usuario,
        siglatb_email: formTemplate.value.email,
      }
      $storeTemplate.atualizar(payload).then((res) => {
        if (res.status === 200) {
          utils.mensagemSucesso(res.message)
          resetFormTemplate()
        } else {
          utils.mensagemErro('Erro ao atualizar dados, verifique os dados informados.', res)
        }
      })
    }
    const validacaoFormTemplate = () => {
      utils.mensagemErro('Preencha todos campos obrigatórios, antes de prosseguir.')
    }
    const resetFormTemplate = () => {
      formTemplate.value = {
        usuario: '',
        email: ''
      }
    }
    onMounted(() => {
    })
    return {
      formTemplate,
      formSubmit,
      validacaoFormTemplate,
      resetFormTemplate,
      cadastrar,
      atualizar
    }
  }
}
</script>
