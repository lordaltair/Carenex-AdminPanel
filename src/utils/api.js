import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: `${process.env.REACT_APP_API_URL}`,
})

/* eslint-disable no-console */
const request = ({ method, url, data = null, params = null, headers = null }) =>
  axiosInstance({
    method,
    url,
    data,
    params,
    headers,
  })
    .then(res => {
      console.log(res)
      return res
    })
    .catch(err => {
      console.error(err, err.response)
      if (err && err.response && err.response.status === 401) {
        if (localStorage.getItem('authToken')) {
          localStorage.removeItem('authToken')
          window.location.reload()
        }
      }
      throw err
    })
/* eslint-enable no-console */

const api = {}

// Admin
api.postLogin = ({ data }) =>
  request({
    method: 'post',
    url: `/admin/login`,
    data,
  })

api.postTokenRenew = () =>
  request({
    method: 'post',
    url: `/admin/renew`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.getMe = () =>
  request({
    method: 'get',
    url: `/admin/me`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.postChangePassword = ({ data }) =>
  request({
    method: 'post',
    url: `/admin/changepassword`,
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.patchChangeName = ({ data }) =>
  request({
    method: 'patch',
    url: `/admin`,
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.getAdminList = () =>
  request({
    method: 'get',
    url: `/admin`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.getAdmin = ({ urlParams }) =>
  request({
    method: 'get',
    url: `/admin/${urlParams.id}/`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.patchPostAdmin = ({ urlParams, data }) =>
  request({
    method: urlParams.id ? 'patch' : 'post',
    url: urlParams.id ? `/admin/${urlParams.id}` : '/admin',
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.deleteAdmin = ({ urlParams }) =>
  request({
    method: 'delete',
    url: `/admin/${urlParams.id}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// Agent
api.getAgentList = () =>
  request({
    method: 'get',
    url: `/agent`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.getAgent = ({ urlParams }) =>
  request({
    method: 'get',
    url: `/agent/${urlParams.id}/`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.patchPostAgent = ({ urlParams, data }) =>
  request({
    method: urlParams.id ? 'patch' : 'post',
    url: `/agent/${urlParams.id || ''}`,
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// Payment
api.getPaymentList = () =>
  request({
    method: 'get',
    url: `/payment`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// Session
api.getSessionList = () =>
  request({
    method: 'get',
    url: `/session`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.getSession = ({ urlParams }) =>
  request({
    method: 'get',
    url: `/session/${urlParams.id}/`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.patchPostSession = ({ urlParams, data }) =>
  request({
    method: urlParams.id ? 'patch' : 'post',
    url: `/session/${urlParams.id || ''}`,
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.deleteSession = ({ urlParams }) =>
  request({
    method: 'delete',
    url: `/session/${urlParams.id}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// User
api.getUserList = (params = null) =>
  request({
    method: 'get',
    url: `/user`,
    params,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.getUser = ({ urlParams }) =>
  request({
    method: 'get',
    url: `/user/${urlParams.id}/`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.patchPostUser = ({ urlParams, data }) =>
  request({
    method: urlParams.id ? 'patch' : 'post',
    url: `/user/${urlParams.id || ''}`,
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.patchUserStatus = ({ urlParams, data }) =>
  request({
    method: 'patch',
    url: `/user/${urlParams.id}`,
    data,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

api.deleteUser = ({ urlParams }) =>
  request({
    method: 'delete',
    url: `/admin/user/${urlParams.id}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// Analytics
api.getAnalytics = () =>
  request({
    method: 'get',
    url: `/admin/analytics`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// System Health
api.getSystemHealth = () =>
  request({
    method: 'get',
    url: `/admin/health`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

// Audit
api.getAuditLogs = (params = null) =>
  request({
    method: 'get',
    url: `/admin/audit-logs`,
    params,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    },
  })

export default api
