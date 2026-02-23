import React, { useContext } from 'react'
import { Route } from 'react-router-dom'

// material-ui/core
import { Typography, Paper } from '@material-ui/core'

// components
import Loading from 'components/Loading/Loading'

// context
import AdminContext from 'context/Admin/AdminContext'

// utils
import { canAccess } from 'utils/permissions'

function ProtectedRoute({ path, component: Component, ...rest }) {
  const { admin } = useContext(AdminContext)

  const AccessDenied = () => (
    <Paper style={{ padding: 24 }}>
      <Typography variant="h6" color="error">
        Access Denied
      </Typography>
      <Typography variant="body1">
        You do not have permission to access this page.
      </Typography>
    </Paper>
  )

  return (
    <Route
      {...rest}
      path={path}
      render={props => {
        if (!admin) return <Loading message="Loading..." />
        const hasAccess = canAccess(props.location.pathname, admin.level)
        if (!hasAccess) return <AccessDenied />
        return <Component {...props} />
      }}
    />
  )
}

export default ProtectedRoute
