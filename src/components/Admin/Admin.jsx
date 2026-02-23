import React, { useState, useEffect, useCallback, useContext } from 'react'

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
  Button,
} from '@material-ui/core'

// material-ui/icons
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import CheckIcon from '@material-ui/icons/Check'

// components
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'
import DeleteDialog from 'components/DeleteDialog/DeleteDialog'

// context
import AdminContext from 'context/Admin/AdminContext'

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
  success: {
    color: theme.palette.success.main,
  },
  error: {
    color: theme.palette.error.main,
  },
}))

function Admin() {
  const classes = useStyle()
  const { admin: currentAdmin } = useContext(AdminContext)

  const [adminList, setAdminList] = useState([])
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [adminToDelete, setAdminToDelete] = useState(null)

  const getAdminList = useCallback(() => {
    setLoading(true)
    api
      .getAdminList()
      .then(res => {
        setAdminList(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    getAdminList()
  }, [getAdminList])

  const handleRemoveClick = admin => {
    setAdminToDelete(admin)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (!adminToDelete) return
    setServerError(null)
    api
      .deleteAdmin({ urlParams: { id: adminToDelete._id } })
      .then(() => {
        setAdminList(prev => prev.filter(a => a._id !== adminToDelete._id))
        setDeleteDialogOpen(false)
        setAdminToDelete(null)
      })
      .catch(err => {
        if (err.response?.data?.message) {
          setServerError(err.response.data.message)
        }
      })
  }

  if (loading) return <Loading message="Loading admins..." />

  return (
    <Grid container spacing={1}>
      <Grid item xs={12} className={classes.spaceBetween}>
        <LinkWrapper to="/admin/edit">
          <Button variant="contained" color="secondary">
            New
          </Button>
        </LinkWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        <AlertResponse message={serverError} />
      </Grid>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table className={classes.table} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell className={classes.indexColumn}>Index</TableCell>
                <TableCell>Username</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Access Level</TableCell>
                <TableCell>Currenty Active</TableCell>
                <TableCell className={classes.actionsColumn}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {adminList.map((admin, index) => (
                <TableRow key={admin._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{admin.username}</TableCell>
                  <TableCell>{admin.name}</TableCell>
                  <TableCell>{admin.level}</TableCell>
                  <TableCell>
                    {admin.isActive ? (
                      <CheckIcon className={classes.success} />
                    ) : (
                      ''
                    )}
                  </TableCell>
                  <TableCell>
                    <div className={classes.statusIconBox}>
                      {currentAdmin?._id !== admin._id && (
                        <IconButton
                          title="Remove admin"
                          onClick={() => handleRemoveClick(admin)}
                        >
                          <DeleteIcon className={classes.error} />
                        </IconButton>
                      )}
                      <LinkWrapper to={`/admin/edit/${admin._id}`}>
                        <IconButton title="Edit">
                          <EditIcon />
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
        title="admin"
        open={deleteDialogOpen}
        handleClose={() => {
          setDeleteDialogOpen(false)
          setAdminToDelete(null)
        }}
        handleDelete={handleDeleteConfirm}
      />
    </Grid>
  )
}

export default Admin
