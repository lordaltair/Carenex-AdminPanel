import React, { useState, useEffect } from 'react'
import { useHistory, useParams } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Paper, Grid, Button, Typography } from '@material-ui/core'

// components
import TextFieldWrapper from 'components/Input/TextFieldWrapper'
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  container: {
    padding: theme.spacing(1),
  },
  submit: {
    marginRight: theme.spacing(1),
  },
  modal: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paper: {
    backgroundColor: theme.palette.background.paper,
    // border: '2px solid #000',
    // boxShadow: theme.shadows[5],
    padding: theme.spacing(2, 4, 3),
  },
}))

function UserEdit() {
  const classes = useStyle()
  const history = useHistory()
  const { id } = useParams()

  const [name, setName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [createdByAdmin, setCreatedByAdmin] = useState('')
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(!!id)

  useEffect(() => {
    const getUser = () => {
      setLoading(true)
      api
        .getUser({
          urlParams: {
            id,
          },
        })
        .then(res => {
          const userData = res.data
          setName(userData.name)
          setPhoneNumber(userData.phoneNumber)
          setCreatedByAdmin(userData.createdByAdmin)
        })
        .catch(err => {
          if (err.response && err.response.data) {
            setServerError(err.response.data.message)
          }
        })
        .finally(() => setLoading(false))
    }

    if (id) {
      getUser()
    } else {
      setLoading(false)
    }
  }, [id])

  const handleSubmit = event => {
    event.preventDefault()
    setServerError(null)
    api
      .patchPostUser({
        urlParams: {
          id,
        },
        data: {
          name,
          phoneNumber,
          createdByAdmin,
        },
      })
      .then(() => {
        history.push('/user')
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
  }

  if (loading) return <Loading message="Loading user..." />

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Paper className={classes.container}>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Typography variant="h5">{id ? 'Edit' : 'New'}</Typography>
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
              <TextFieldWrapper
                label="Phone Number"
                id="phoneNumber"
                name="phoneNumber"
                value={phoneNumber}
                onChange={event => {
                  setPhoneNumber(event.target.value)
                }}
                required
              />
            </Grid>
            {/* <Grid item xs={12} md={6}>
              <TextFieldWrapper
                label="Type"
                id="type"
                name="type"
                value={type}
                onChange={event => {
                  setType(event.target.value)
                }}
              />
            </Grid> */}
            <Grid item xs={12} md={6}>
              <AlertResponse message={serverError} />
            </Grid>
            <Grid item xs={11}>
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                className={classes.submit}
              >
                Submit
              </Button>
              <LinkWrapper to="/user">
                <Button variant="contained" color="default">
                  Cancel
                </Button>
              </LinkWrapper>
            </Grid>
          </Grid>
        </Paper>
      </form>
    </>
  )
}

export default UserEdit
