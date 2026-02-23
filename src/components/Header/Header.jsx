import React, { useContext } from 'react'
import { useHistory } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { AppBar, Toolbar, IconButton, Typography } from '@material-ui/core'

// material-ui/icons
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
import PersonIcon from '@material-ui/icons/Person'

// context
import AdminContext from 'context/Admin/AdminContext'

const useStyle = makeStyles(theme => ({
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
  },
  title: {
    flexGrow: 1,
  },
  user: {
    marginRight: theme.spacing(1),
  },
}))

const handleLogout = () => {
  localStorage.removeItem('authToken')
  window.location.reload()
}

function Header() {
  const classes = useStyle()
  const history = useHistory()

  const { admin } = useContext(AdminContext)

  const changeRoute = route => {
    history.push(route)
  }

  return (
    <AppBar position="fixed" className={classes.appBar}>
      <Toolbar>
        <Typography variant="h5" className={classes.title}>
          Carenex
        </Typography>
        {admin?._id && (
          <Typography variant="h6" className={classes.user}>
            {admin?.name} ({admin?.username})
          </Typography>
        )}
        <IconButton
          color="inherit"
          onClick={() => {
            changeRoute('/account')
          }}
          title="Account Management"
        >
          <PersonIcon />
        </IconButton>
        <IconButton color="inherit" onClick={handleLogout} title="Logout">
          <ExitToAppIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}

export default Header
