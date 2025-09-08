<template>
    <div>{{ usuarioAutenticado }}</div>
</template>

<script>
import { storeAutenticacao } from 'stores/storeAutenticacao'
export default {
 name: 'NomePaginaComponente',
 setup() {
   const $storeAutenticacao = storeAutenticacao()
   const usuarioAutenticado = $storeAutenticacao.usuario
   return {
     usuarioAutenticado
   }
 }
}
</script>
