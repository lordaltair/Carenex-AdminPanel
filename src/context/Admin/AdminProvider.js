import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

// context
import AdminContext from 'context/Admin/AdminContext'

// utils
import api from 'utils/api'

const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null)

  useEffect(() => {
    const getAdmin = () => {
      api
        .getMe()
        .then(res => {
          setAdmin(res.data)
        })
        .catch(err => {
          if (err && err.response && err.response.status === 401) {
            localStorage.removeItem('authToken')
            window.location.reload()
          }
        })
    }

    getAdmin()
  }, [])

  return (
    <AdminContext.Provider value={{ admin }}>{children}</AdminContext.Provider>
  )
}

AdminProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export default AdminProvider
