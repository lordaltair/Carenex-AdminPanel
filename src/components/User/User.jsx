import React, { useState, useEffect, useCallback } from 'react'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import {
  Grid,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
} from '@material-ui/core'

// material-ui/icons
import ListIcon from '@material-ui/icons/List'
import CreditCardIcon from '@material-ui/icons/CreditCard'
// import VisibilityIcon from '@material-ui/icons/Visibility'
import DeleteIcon from '@material-ui/icons/Delete'

// components
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'
import DeleteDialog from 'components/DeleteDialog/DeleteDialog'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  table: {
    minWidth: 650,
  },
  featuredImage: {
    // maxWidth: '100%',
    maxHeight: '50px',
  },
  indexColumn: {
    width: '70px',
  },
  actionsColumn: {
    width: '180px',
  },
  statusIconBox: {
    display: 'flex',
    flexDirection: 'row-reverse',
    justifyContent: 'center',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: theme.spacing(1),
  },
  spaceBetween: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  externalLink: {
    textDecoration: 'none !important',
  },
  error: {
    color: theme.palette.error.main,
  },
}))

function User() {
  const classes = useStyle()

  const [userList, setUserList] = useState([])
  const [sessionList, setSessionList] = useState([])
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState(null)

  const filteredUsers = userList

  const getUserList = useCallback(() => {
    setLoading(true)
    api
      .getUserList()
      .then(res => {
        setUserList(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    getUserList()
  }, [getUserList])

  const getSessionList = useCallback(() => {
    api
      .getSessionList()
      .then(res => {
        setSessionList(res.data)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    getSessionList()
  }, [getSessionList])

  const handleRemoveClick = user => {
    setUserToDelete(user)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (!userToDelete) return
    setServerError(null)
    api
      .deleteUser({ urlParams: { id: userToDelete._id } })
      .then(() => {
        setUserList(prev => prev.filter(u => u._id !== userToDelete._id))
        setDeleteDialogOpen(false)
        setUserToDelete(null)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
  }

  if (loading) return <Loading message="Loading users..." />

  return (
    <Grid container spacing={1}>
      <Grid item xs={12} md={6}>
        <AlertResponse message={serverError} />
      </Grid>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table className={classes.table} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell className={classes.indexColumn}>Index</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Country</TableCell>
                <TableCell>Credit</TableCell>
                <TableCell>Sessions</TableCell>
                <TableCell className={classes.actionsColumn}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((user, index) => (
                <TableRow key={user._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.country}</TableCell>
                  <TableCell>{`$${user.credit || 0}`}</TableCell>
                  <TableCell>
                    {sessionList.filter(
                      session => session?.user?._id === user._id,
                    ).length || 0}
                  </TableCell>
                  <TableCell>
                    <div className={classes.statusIconBox}>
                      <IconButton
                        title="Remove user"
                        onClick={() => handleRemoveClick(user)}
                      >
                        <DeleteIcon className={classes.error} />
                      </IconButton>
                      {/* <LinkWrapper to={`/user/detail/${user._id}`}>
                        <IconButton title="View details">
                          <VisibilityIcon />
                        </IconButton>
                      </LinkWrapper> */}
                      <LinkWrapper to={`/payment?email=${user.email}`}>
                        <IconButton title="Payments">
                          <CreditCardIcon />
                        </IconButton>
                      </LinkWrapper>
                      <LinkWrapper to={`/session?email=${user.email}`}>
                        <IconButton title="Sessions">
                          <ListIcon />
                        </IconButton>
                      </LinkWrapper>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
      <DeleteDialog
        title="user"
        open={deleteDialogOpen}
        handleClose={() => {
          setDeleteDialogOpen(false)
          setUserToDelete(null)
        }}
        handleDelete={handleDeleteConfirm}
      />
    </Grid>
  )
}

export default User
