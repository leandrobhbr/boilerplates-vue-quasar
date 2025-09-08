import { Notify, Loading } from 'quasar'

export default function ({ app, router }) {
  const utils = {
    mensagemErro(msg, error = '') {
      this.objErros = ''
      this.msgErro = ''
      if (error !== '' && error?.response?.data?.message === 'Token has expired') {
        router.push({ name: 'login' })
        return
      }
      if (error !== '' && error?.response?.status !== 422) {
        this.msgErro = `${error?.response?.data?.message} <br/> Caso persista o problema entre em contato com o suporte (email@email.com). <br/> Status ${error.response.status} ${error.response.statusText}`
      } else if (error !== '' && error?.response?.status === 422) {
        this.objErros = error?.response?.data?.errors
        for (const prop in this.objErros) {
          this.msgErro = `${this.msgErro} <br/> ${this.objErros[prop]}`
        }
      }
      Notify.create({
        message: `${msg} <br/><br/> ${this.msgErro}`,
        color: 'negative',
        textColor: 'white',
        position: 'center',
        icon: 'report_problem',
        timeout: 5000,
        html: true,
      })
    },
    mensagemSucesso(msg) {
      Notify.create({
        message: msg,
        color: 'positive',
        textColor: 'white',
        position: 'center',
        icon: 'cloud_done',
        timeout: 1000,
        html: true,
      })
    },
    mensagemWarning(msg, time = 5000) {
      Notify.create({
        message: msg,
        color: 'orange-6',
        textColor: 'white',
        position: 'top',
        icon: 'warning',
        timeout: time,
        html: true,
      })
    },
    setCloseLoading() {
      setTimeout(() => {
        Loading.hide()
      }, 500)
    },
    montaFormData(payload, files = null) {
      const formData = new FormData()
      if (files && files.length > 0) {
        for (let i = 0; i < files.length; i++) {
          formData.append('files[' + i + ']', files[i])
        }
      }
      for (const [key, value] of Object.entries(payload)) {
        formData.append(key, value)
      }
      return formData
    },
    converteData(data) {
      let d = data.replace(/-0/g, '-')
      d = parseInt(d.replace(/-/g, ''))
      return d
    },
    primeiroNome(nomeCompleto) {
      const nome = nomeCompleto.split(' ')
      return nome[0]
    },
    sobreNome(nomeCompleto) {
      const indexOfSpace = nomeCompleto.indexOf(' ')
      if (indexOfSpace === -1) {
        return ''
      }
      return nomeCompleto.substring(indexOfSpace + 1)
    },
    topoPagina() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      // para subir scrool das modais
      const list = document.getElementsByClassName('scroll')
      for (const item of list) {
        item.scrollTo(0, 0)
      }
    },
    validaEmail: function (email) {
      const re =
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      return re.test(email)
    },
    showLoadingWithMessage: function (msg) {
      return Loading.show({ message: msg, html: true })
    },
    hideLoading: function () {
      return Loading.hide()
    },
    showLoading: function () {
      return Loading.show()
    },
    dateFormat(dateIn) {
      if (!dateIn) return dateIn
      const dataT = dateIn + 'T00:00:00'
      const dataCriacao = new Date(dataT)
      const mes = dataCriacao.getMonth() + 1
      return dataCriacao.getDate() + '/' + mes + '/' + dataCriacao.getFullYear()
    },
    dateTimeFormat(dateIn) {
      if (dateIn === null) return dateIn
      const dataT = dateIn
      const dataCriacao = new Date(dataT)
      const mes = dataCriacao.getMonth() + 1
      const hora = (dataCriacao.getHours() < 10 ? '0' : '') + dataCriacao.getHours()
      const minuto = (dataCriacao.getMinutes() < 10 ? '0' : '') + dataCriacao.getMinutes()
      return (
        dataCriacao.getDate() +
        '/' +
        mes +
        '/' +
        dataCriacao.getFullYear() +
        ' ' +
        hora +
        ':' +
        minuto
      )
    },
    dateFormatMesAno(dateIn) {
      if (dateIn === null) return dateIn
      const dataT = dateIn + 'T00:00:00'
      const dataCriacao = new Date(dataT)
      const mes = dataCriacao.getMonth() + 1
      return this.voltaMes(mes) + '/' + dataCriacao.getFullYear()
    },
  }
  app.mixin({
    beforeCreate() {
      this.dateTimeFormat = function (dateIn) {
        if (dateIn === null) return dateIn
        const dataT = dateIn
        const dataCriacao = new Date(dataT)
        const mes = dataCriacao.getMonth() + 1
        const hora = (dataCriacao.getHours() < 10 ? '0' : '') + dataCriacao.getHours()
        const minuto = (dataCriacao.getMinutes() < 10 ? '0' : '') + dataCriacao.getMinutes()
        return (
          dataCriacao.getDate() +
          '/' +
          mes +
          '/' +
          dataCriacao.getFullYear() +
          ' ' +
          hora +
          ':' +
          minuto
        )
      }
      this.dateFormat = function (dateIn) {
        if (!dateIn) return dateIn
        let dataT = dateIn.split('T')[0]
        dataT = dataT + 'T00:00:00'
        const dataCriacao = new Date(dataT)
        const mes = dataCriacao.getMonth() + 1
        return dataCriacao.getDate() + '/' + mes + '/' + dataCriacao.getFullYear()
      }
      this.dateFormatMesAno = function (dateIn) {
        if (dateIn === null) return dateIn
        const dataT = dateIn + 'T00:00:00'
        const dataCriacao = new Date(dataT)
        const mes = dataCriacao.getMonth() + 1
        return this.voltaMes(mes) + '/' + dataCriacao.getFullYear()
      }
      this.voltar = function () {
        router.go(-1)
      }
    },
  })
  app.utils = utils
  //store.$utils = utils
  app.provide('utils', utils)
}
