import { Notify } from 'quasar'
import { storeAutenticacao } from 'src/stores/storeAutenticacao'

export default ({ router, store, app }) => {
  const $storeAutenticacao = storeAutenticacao()
  const acl = {
    redireciona () {
      return router.push({ name: 'login' })
    }
  }
  router.beforeEach((to, from, next) => {
    const requiresAuth = to.matched[0].meta.requiresAuth || false
    const racl = to.matched[0].meta.racl || false
    const usuarioAuth = $storeAutenticacao.usuario
    if (to.name !== 'offline' && navigator.onLine === false) {
      return next({ path: 'offline' })
    }
    if (requiresAuth && usuarioAuth === null) {
      return next({ path: '/login' })
    }
    if (racl && racl.includes(usuarioAuth.usu_permissao) === false) {
      Notify.create({
        message: 'Acesso não autorizado pelo frontend do sistema',
        color: 'negative',
        textColor: 'white',
        position: 'top',
        icon: 'report_problem',
        duration: '10000',
        html: true
      })
      acl.redireciona()
    }
    return next()
  })
  app.mixin({
    beforeCreate () {
      const options = this.$options
      if (options.acl) {
        this.$acl = options.acl
      } else if (options.parent) {
        this.$acl = options.parent.$acl
      }
    }
  })
  app.acl = acl
  store.$acl = acl
}
