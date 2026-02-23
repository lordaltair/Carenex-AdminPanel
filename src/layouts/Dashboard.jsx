import React from 'react'
import { Switch, Route, Redirect } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'

// components
import Header from 'components/Header/Header'
import Sidebar from 'components/Sidebar/Sidebar'
import Desktop from 'components/Desktop/Desktop'
import Account from 'components/Account/Account'
import Admin from 'components/Admin/Admin'
import AdminEdit from 'components/Admin/AdminEdit'
// import Agent from 'components/Agent/Agent'
// import AgentEdit from 'components/Agent/AgentEdit'
import Session from 'components/Session/Session'
import SessionDetails from 'components/Session/SessionDetails'
import Payment from 'components/Payment/Payment'
import User from 'components/User/User'
import UserDetail from 'components/User/UserDetail'
import UserEdit from 'components/User/UserEdit'
import AuditLogs from 'components/AuditLogs/AuditLogs'
import SystemHealth from 'components/SystemHealth/SystemHealth'

// context
import AdminProvider from 'context/Admin/AdminProvider'
import ProtectedRoute from 'components/ProtectedRoute/ProtectedRoute'

const useStyle = makeStyles(theme => ({
  root: {
    display: 'flex',
  },
  toolbar: theme.mixins.toolbar,
  content: {
    flexGrow: 1,
    padding: theme.spacing(3),
  },
}))

function Dashboard() {
  const classes = useStyle()

  return (
    <div className={classes.root}>
      <AdminProvider>
        <Header />
        <Sidebar />
        <main className={classes.content}>
          <div className={classes.toolbar} />
          <Switch>
            <Route exact path="/" component={() => <Desktop />} />
            <Route exact path="/account" component={Account} />
            <Route exact path="/admin" component={Admin} />
            <ProtectedRoute
              exact
              path="/admin/edit/:id?"
              component={AdminEdit}
            />
            {/* <Route exact path="/agent" component={Agent} />
            <Route exact path="/agent/edit/:id?" component={AgentEdit} /> */}
            <Route exact path="/session" component={Session} />
            <Route
              exact
              path="/session/detail/:id"
              component={SessionDetails}
            />
            <Route exact path="/payment" component={Payment} />
            <Route exact path="/user" component={User} />
            <Route exact path="/user/detail/:id" component={UserDetail} />
            <Route exact path="/user/edit/:id?" component={UserEdit} />
            <ProtectedRoute
              exact
              path="/audit-logs"
              component={AuditLogs}
            />
            <ProtectedRoute
              exact
              path="/system-health"
              component={SystemHealth}
            />
            <Redirect to="/" />
          </Switch>
        </main>
      </AdminProvider>
    </div>
  )
}

export default Dashboard
