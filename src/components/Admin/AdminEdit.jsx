import React, { useState, useEffect } from 'react'
import { useHistory, useParams } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import {
  Paper,
  Grid,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@material-ui/core'

// components
import TextFieldWrapper from 'components/Input/TextFieldWrapper'
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const ADMIN_LEVELS = ['USER', 'FULL', 'SUPERADMIN']

const useStyle = makeStyles(theme => ({
  container: {
    padding: theme.spacing(2),
    maxWidth: 600,
  },
  submit: {
    marginRight: theme.spacing(1),
  },
}))

function AdminEdit() {
  const classes = useStyle()
  const history = useHistory()
  const { id } = useParams()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [level, setLevel] = useState('FULL')
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(!!id)

  useEffect(() => {
    if (id) {
      setLoading(true)
      api
        .getAdmin({ urlParams: { id } })
        .then(res => {
          const admin = res.data
          setUsername(admin.username)
          setName(admin.name)
          setLevel(admin.level || 'FULL')
        })
        .catch(err => {
          if (err.response?.data?.message) {
            setServerError(err.response.data.message)
          }
        })
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleSubmit = event => {
    event.preventDefault()
    setServerError(null)
    const data = { username, name, level }
    if (!id) {
      if (!password?.trim()) {
        setServerError('Password is required for new admin.')
        return
      }
      data.password = password
    } else if (password?.trim()) {
      data.password = password
    }
    api
      .patchPostAdmin({
        urlParams: { id: id || undefined },
        data,
      })
      .then(() => {
        history.push('/admin')
      })
      .catch(err => {
        if (err.response?.data?.message) {
          setServerError(err.response.data.message)
        }
      })
  }

  if (loading) return <Loading message="Loading admin..." />

  return (
    <form onSubmit={handleSubmit}>
      <Paper className={classes.container}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="h5">{id ? 'Edit Admin' : 'Add Admin'}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label="Username"
              id="username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              fullWidth
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label={id ? 'Password (leave blank to keep current)' : 'Password'}
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required={!id}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextFieldWrapper
              label="Name"
              id="name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              fullWidth
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl variant="outlined" fullWidth>
              <InputLabel id="level-label">Level</InputLabel>
              <Select
                labelId="level-label"
                value={level}
                onChange={e => setLevel(e.target.value)}
                label="Level"
              >
                {ADMIN_LEVELS.map(lvl => (
                  <MenuItem key={lvl} value={lvl}>
                    {lvl}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <AlertResponse message={serverError} />
          </Grid>
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              className={classes.submit}
            >
              {id ? 'Save' : 'Add Admin'}
            </Button>
            <LinkWrapper to="/admin">
              <Button variant="outlined" color="default">
                Cancel
              </Button>
            </LinkWrapper>
          </Grid>
        </Grid>
      </Paper>
    </form>
  )
}

export default AdminEdit
