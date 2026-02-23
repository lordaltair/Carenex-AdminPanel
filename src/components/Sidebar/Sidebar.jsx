import React, { useContext } from 'react'
import { useHistory, useLocation } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Drawer, Divider, List } from '@material-ui/core'

// material-ui/icons
import DashboardIcon from '@material-ui/icons/Dashboard'
import PeopleIcon from '@material-ui/icons/People'
// import AssignmentIcon from '@material-ui/icons/Assignment'
import ListIcon from '@material-ui/icons/List'
import CreditCardIcon from '@material-ui/icons/CreditCard'
import SupervisorAccountIcon from '@material-ui/icons/SupervisorAccount'
import HistoryIcon from '@material-ui/icons/History'
import BuildIcon from '@material-ui/icons/Build'

// components
import SidebarItem from 'components/Sidebar/SidebarItem'

// context
import AdminContext from 'context/Admin/AdminContext'

// utils
import { hasLevel } from 'utils/permissions'

const drawerWidth = 240

const useStyle = makeStyles(theme => ({
  toolbar: theme.mixins.toolbar,
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
  },
  drawerPaper: {
    width: drawerWidth,
  },
}))

function Sidebar() {
  const classes = useStyle()
  const history = useHistory()
  const location = useLocation()
  const { admin } = useContext(AdminContext)
  const adminLevel = admin?.level || ''

  const changeRoute = route => {
    history.push(route)
  }

  return (
    <Drawer
      className={classes.drawer}
      variant="permanent"
      classes={{
        paper: classes.drawerPaper,
      }}
      anchor="left"
    >
      <div className={classes.toolbar} />
      <Divider />
      <List>
        <SidebarItem
          label="Dashboard"
          icon={<DashboardIcon />}
          onClick={() => changeRoute('/')}
          selected={location.pathname === '/'}
        />
      </List>
      <Divider />
      <List>
        <SidebarItem
          label="User Management"
          icon={<PeopleIcon />}
          onClick={() => changeRoute('/user')}
          selected={location.pathname.slice(0, 5) === '/user'}
        />
        <SidebarItem
          label="Sessions"
          icon={<ListIcon />}
          onClick={() => changeRoute('/session')}
          selected={location.pathname.slice(0, 8) === '/session'}
        />
        {/* <SidebarItem
          label="Agents"
          icon={<AssignmentIcon />}
          onClick={() => changeRoute('/agent')}
          selected={location.pathname.slice(0, 11) === '/agent'}
        /> */}
        <SidebarItem
          label="Payments"
          icon={<CreditCardIcon />}
          onClick={() => changeRoute('/payment')}
          selected={location.pathname.slice(0, 8) === '/payment'}
        />
        {hasLevel(adminLevel, 'USER') && (
          <SidebarItem
            label="Admins"
            icon={<SupervisorAccountIcon />}
            onClick={() => changeRoute('/admin')}
            selected={location.pathname.slice(0, 6) === '/admin'}
          />
        )}
        {hasLevel(adminLevel, 'FULL') && (
          <SidebarItem
            label="Audit Logs"
            icon={<HistoryIcon />}
            onClick={() => changeRoute('/audit-logs')}
            selected={location.pathname.slice(0, 12) === '/audit-logs'}
          />
        )}
        {hasLevel(adminLevel, 'SUPERADMIN') && (
          <SidebarItem
            label="System Health"
            icon={<BuildIcon />}
            onClick={() => changeRoute('/system-health')}
            selected={location.pathname.slice(0, 14) === '/system-health'}
          />
        )}
      </List>
    </Drawer>
  )
}

export default Sidebar
