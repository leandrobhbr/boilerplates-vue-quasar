const routes = [
  {
    path: '/gerenciar-usuarios',
    meta: { requiresAuth: true, racl: 'ADM' },
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('pages/GerenciarUsuarios.vue'),
        name: 'gerenciar-usuarios',
      },
    ],
  },
  {
    path: '/meu-perfil',
    meta: { requiresAuth: true, racl: 'USU|ADM' },
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', component: () => import('pages/MeuPerfil.vue'), name: 'meu-perfil' }],
  },
  {
    path: '/login',
    component: () => import('layouts/LoginLayout.vue'),
    children: [{ path: '', component: () => import('pages/LoginSistema.vue'), name: 'login' }],
  },
  {
    path: '/logout',
    meta: { requiresAuth: true },
    component: () => import('layouts/LoginLayout.vue'),
    children: [{ path: '', component: () => import('pages/LogoutSistema.vue'), name: 'logout' }],
  },
  {
    path: '/forgot',
    component: () => import('layouts/LoginLayout.vue'),
    children: [{ path: '', component: () => import('pages/ForgotSistema.vue'), name: 'forgot' }],
  },
  {
    path: '/reset',
    component: () => import('layouts/LoginLayout.vue'),
    children: [
      {
        path: ':token/:email/acao',
        component: () => import('pages/ResetSistema.vue'),
        name: 'reset',
      },
    ],
  },
]

export default routes
