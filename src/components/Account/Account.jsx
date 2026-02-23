import React, { useState, useEffect } from 'react'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Grid, Paper, Typography, Button, Divider } from '@material-ui/core'

// components
import AlertResponse from 'components/AlertResponse/AlertResponse'
import TextFieldWrapper from 'components/Input/TextFieldWrapper'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  container: {
    padding: theme.spacing(1),
  },
  submit: {
    marginRight: theme.spacing(1),
  },
  section: {
    margin: `${theme.spacing(3)}px 0px`,
  },
  submitContainer: {
    padding: theme.spacing(1),
  },
}))

function Account() {
  const classes = useStyle()

  const [alertMessageName, setAlertMessageName] = useState(null)
  const [alertMessagePassword, setAlertMessagePassword] = useState(null)

  const [name, setName] = useState('')
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [repeatNewPassword, setRepeatNewPassword] = useState('')

  useEffect(() => {
    api
      .getMe()
      .then(res => {
        setName(res.data.name)
      })
      .catch(err => {
        if (err && err.response && err.response.status === 401) {
          localStorage.removeItem('authToken')
          window.location.reload()
        }
      })
  }, [])

  const handleSubmitPassword = event => {
    event.preventDefault()
    setAlertMessagePassword(null)
    api
      .postChangePassword({
        data: {
          oldPassword,
          newPassword,
          repeatNewPassword,
        },
      })
      .then(() => {
        setAlertMessagePassword({
          message: 'Password Updated Successfully.',
          type: 'success',
        })

        setOldPassword('')
        setNewPassword('')
        setRepeatNewPassword('')
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setAlertMessagePassword({
            message: err.response.data.message,
            type: 'error',
          })

          setOldPassword('')
          setNewPassword('')
          setRepeatNewPassword('')
        }
      })
  }

  const handleSubmitName = event => {
    event.preventDefault()
    setAlertMessageName(null)
    api
      .patchChangeName({
        data: {
          name,
        },
      })
      .then(() => {
        setAlertMessageName({
          message: 'Name Changed Successfully.',
          type: 'success',
        })
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setAlertMessageName({
            message: err.response.data.message,
            type: 'error',
          })
        }
      })
  }

  return (
    <Paper className={classes.container}>
      <form onSubmit={handleSubmitName}>
        <Grid container spacing={1} direction="column">
          <Grid item xs={12}>
            <Typography variant="h5">Account Info</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label="Name"
              id="name"
              name="name"
              value={name}
              onChange={event => {
                setName(event.target.value)
              }}
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <AlertResponse
              message={alertMessageName && alertMessageName.message}
              type={alertMessageName && alertMessageName.type}
            />
          </Grid>
          <Grid item xs={11} className={classes.submitContainer}>
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              className={classes.submit}
            >
              Submit
            </Button>
          </Grid>
        </Grid>
      </form>
      <Divider className={classes.section} />
      <form onSubmit={handleSubmitPassword}>
        <Grid container spacing={1} direction="column">
          <Grid item xs={12}>
            <Typography variant="h5">Password</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label="Current Password"
              id="oldpassword"
              name="oldpassword"
              value={oldPassword}
              onChange={event => {
                setOldPassword(event.target.value)
              }}
              type="password"
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label="New Password"
              id="newpassword"
              name="newpassword"
              value={newPassword}
              onChange={event => {
                setNewPassword(event.target.value)
              }}
              type="password"
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label="Repeat New Password"
              id="repeatnewpassword"
              name="repeatnewpassword"
              value={repeatNewPassword}
              onChange={event => {
                setRepeatNewPassword(event.target.value)
              }}
              type="password"
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <AlertResponse
              message={alertMessagePassword && alertMessagePassword.message}
              type={alertMessagePassword && alertMessagePassword.type}
            />
          </Grid>
          <Grid item xs={11} className={classes.submitContainer}>
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              className={classes.submit}
            >
              Submit
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  )
}

export default Account
