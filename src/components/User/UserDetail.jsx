import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useHistory } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import {
  Paper,
  Button,
  Typography,
  IconButton,
  Box,
  Divider,
} from '@material-ui/core'

// material-ui/icons
import DeleteIcon from '@material-ui/icons/Delete'
import ListIcon from '@material-ui/icons/List'
import CreditCardIcon from '@material-ui/icons/CreditCard'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'

// components
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import DeleteDialog from 'components/DeleteDialog/DeleteDialog'
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  root: {
    padding: theme.spacing(3),
    maxWidth: 900,
  },
  header: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(3),
    gap: theme.spacing(2),
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  headerActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
  },
  profileCard: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },
  infoRow: {
    display: 'flex',
    padding: theme.spacing(1.5, 0),
    borderBottom: `1px solid ${theme.palette.divider}`,
    '&:last-child': {
      borderBottom: 'none',
    },
  },
  infoLabel: {
    flex: '0 0 160px',
    color: theme.palette.text.secondary,
    fontWeight: 500,
  },
  infoValue: {
    flex: 1,
  },
  removeButton: {
    color: theme.palette.error.main,
    borderColor: theme.palette.error.main,
    '&:hover': {
      borderColor: theme.palette.error.dark,
      backgroundColor: theme.palette.error.light,
    },
  },
}))

function UserDetail() {
  const classes = useStyle()
  const { id } = useParams()
  const history = useHistory()

  const [user, setUser] = useState(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)

  const getUser = useCallback(() => {
    if (!id) return
    setLoading(true)
    api
      .getUser({ urlParams: { id } })
      .then(res => {
        setUser(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    getUser()
  }, [getUser])

  const handleRemoveConfirm = () => {
    setServerError(null)
    api
      .deleteUser({ urlParams: { id } })
      .then(() => {
        setDeleteDialogOpen(false)
        history.push('/user')
      })
      .catch(err => {
        const msg =
          err?.response?.data?.message ||
          (err?.response?.status === 401
            ? 'Session expired. Please log in again.'
            : err?.message || 'Failed to delete user.')
        setServerError(msg)
      })
  }

  if (loading) return <Loading message="Loading user details..." />
  if (!user && !serverError) return null

  const infoItems = [
    { label: 'Email', value: user?.email },
    { label: 'Name', value: user?.name },
    { label: 'Country', value: user?.country },
    { label: 'Credit', value: `$${user?.credit || 0}` },
  ]

  return (
    <Box className={classes.root}>
      <div className={classes.header}>
        <div className={classes.headerTitle}>
          <LinkWrapper to="/user">
            <IconButton size="small" aria-label="Back to users">
              <ArrowBackIcon />
            </IconButton>
          </LinkWrapper>
          <Typography variant="h5">User Details</Typography>
        </div>
        <div className={classes.headerActions}>
          <LinkWrapper to={`/payment?email=${user.email}`}>
            <Button variant="outlined" startIcon={<CreditCardIcon />}>
              Payments
            </Button>
          </LinkWrapper>
          <LinkWrapper to={`/session?email=${user.email}`}>
            <Button variant="outlined" startIcon={<ListIcon />}>
              Sessions
            </Button>
          </LinkWrapper>
          <Button
            variant="outlined"
            className={classes.removeButton}
            startIcon={<DeleteIcon />}
            onClick={() => setDeleteDialogOpen(true)}
          >
            Remove
          </Button>
        </div>
      </div>

      <AlertResponse message={serverError} />

      <Paper className={classes.profileCard} elevation={1}>
        <Typography variant="subtitle1" color="primary" gutterBottom>
          Profile
        </Typography>
        <Divider style={{ marginBottom: 16 }} />
        {infoItems.map(({ label, value }) => (
          <div key={label} className={classes.infoRow}>
            <Typography variant="body2" className={classes.infoLabel}>
              {label}
            </Typography>
            <Typography variant="body1" className={classes.infoValue}>
              {value || '—'}
            </Typography>
          </div>
        ))}
      </Paper>

      <DeleteDialog
        title="user"
        open={deleteDialogOpen}
        handleClose={() => setDeleteDialogOpen(false)}
        handleDelete={handleRemoveConfirm}
      />
    </Box>
  )
}

export default UserDetail
