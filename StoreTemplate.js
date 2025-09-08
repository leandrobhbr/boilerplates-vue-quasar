import { defineStore } from 'pinia'
import axios from 'axios'
import { Loading } from 'quasar'
// import { storeAutenticacao } from './storeAutenticacao' // Importa a store de autenticação se precisar acessar o estado dela

export const storeAutenticacao = defineStore('storeAutenticacao', {
  state: () => ({
    usuario: null,
  }),
  persist: { storage: sessionStorage },
  getters: {},
  actions: {
    async exemploComToken(payload) {
      Loading.show()
      try {
        const token = this.usuario.token
        // const token = storeAutenticacao().usuario.token // Alternativamente, acessa o token da store de autenticação
        const response = await axios.post(`${process.env.API}/metodo`, payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        // this.usuario = response.data // Se precisar atualizar o estado com a resposta
        return response
      } catch (error) {
        return error
      } finally {
        Loading.hide()
      }
    },
    async exemploSemToken(payload) {
      Loading.show()
      try {
        const response = await axios.post(`${process.env.API}/metodo`, payload)
        return response
      } catch (error) {
        return error
      } finally {
        Loading.hide()
      }
    },
    async exemploGet() {
      try {
        const token = storeAutenticacao().usuario.token
        const response = await axios.get(`${process.env.API}/metodo`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        return response
      } catch (error) {
        return error
      }
    },
    async exemploPut(payload) {
      try {
        const token = storeAutenticacao().usuario.token
        const response = await axios.put(`${process.env.API}/metodo/${payload.siglatb_hashid}`, payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        return response
      } catch (error) {
        return error
      }
    },
    async exemploDelete(hashid) {
      try {
        const token = storeAutenticacao().usuario.token
        const response = await axios.delete(`${process.env.API}/metodo/${hashid}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        return response
      } catch (error) {
        return error
      }
    },

  },
})
