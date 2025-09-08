<template>
  <q-page class="q-pa-md">
    <table class="tb-geral table-zebrada">
      <thead>
        <tr>
          <th>Usuário</th>
          <th>E-mail</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="usuario in dataTableUsuarios" :key="usuario.id">
          <td>{{ usuario.name }}</td>
          <td>{{ usuario.email }}</td>
          <td>
            <q-icon
              title="editar usuário"
              name="edit"
              size="20px"
              color="primary"
              class="cursor-pointer q-ml-sm"
              @click="editarUsuario(usuario)"
            />
            <q-icon
              title="excluir usuário"
              name="delete_forever"
              size="20px"
              color="red"
              class="cursor-pointer q-ml-sm"
              @click="excluirUsuario(usuario)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </q-page>
</template>

<script>
import { ref, onMounted, inject } from 'vue'
import { storeGerenciarUsuarios } from 'src/stores/storeGerenciarUsuarios'

export default {
  setup() {
    const utils = inject('utils')
    const dataTableUsuarios = ref([])
    const $storeGerenciarUsuarios = storeGerenciarUsuarios()
    const editarUsuario = (usuario) => {
      console.log(usuario)
    }
    const excluirUsuario = (usuario) => {
      console.log(usuario)
    }
    const listarUsuarios = () => {
      $storeGerenciarUsuarios.listarUsuarios().then((res) => {
        if (res.status === 200) {
          dataTableUsuarios.value = res.data
        } else {
          utils.mensagemErro('Erro ao listar usuários.', res)
        }
      })
    }
    onMounted(() => {
      listarUsuarios()
    })
    return {
      dataTableUsuarios,
      editarUsuario,
      excluirUsuario,
      listarUsuarios,
    }
  },
}
</script>
