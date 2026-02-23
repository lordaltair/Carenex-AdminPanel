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
  Button,
} from '@material-ui/core'

// components
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  table: {
    minWidth: 650,
  },
  indexColumn: {
    width: '70px',
  },
  filterBar: {
    marginBottom: theme.spacing(2),
  },
}))

function AuditLogs() {
  const classes = useStyle()

  const [logList, setLogList] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(20)
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)

  const getAuditLogs = useCallback(() => {
    setServerError(null)
    setLoading(true)
    api
      .getAuditLogs({ page, limit })
      .then(res => {
        const data = res.data
        const items = Array.isArray(data?.items) ? data.items : (Array.isArray(data) ? data : [])
        setLogList(items)
        setTotal(data?.total ?? items.length)
        setPage(data?.page ?? 1)
        setLimit(data?.limit ?? 20)
      })
      .catch(err => {
        const status = err.response?.status
        const msg = err.response?.data?.message
        if (status === 400 || status === 403) {
          setServerError(msg || 'Access denied. Audit Logs requires FULL or SUPERADMIN.')
        } else if (msg) {
          setServerError(msg)
        } else {
          setServerError('Unable to load audit logs. Check backend is running.')
        }
        setLogList([])
      })
      .finally(() => setLoading(false))
  }, [page, limit])

  useEffect(() => {
    getAuditLogs()
  }, [getAuditLogs])

  if (loading) return <Loading message="Loading audit logs..." />

  const totalPages = Math.max(1, Math.ceil(total / limit))
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1
  const endItem = Math.min(page * limit, total)

  return (
    <Grid container spacing={1}>
      <Grid item xs={12} className={classes.filterBar}>
        <Button variant="outlined" color="primary" onClick={getAuditLogs}>
          Refresh
        </Button>
        {total > 0 && (
          <span style={{ marginLeft: 16, verticalAlign: 'middle' }}>
            Showing {startItem}-{endItem} of {total}
            {totalPages > 1 && (
              <>
                {' · '}
                <Button
                  size="small"
                  disabled={page <= 1}
                  onClick={() => {
                    setPage(p => Math.max(1, p - 1))
                  }}
                >
                  Previous
                </Button>
                {' '}
                <Button
                  size="small"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setPage(p => Math.min(totalPages, p + 1))
                  }}
                >
                  Next
                </Button>
              </>
            )}
          </span>
        )}
      </Grid>
      <Grid item xs={12} md={6}>
        <AlertResponse message={serverError} />
      </Grid>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table className={classes.table} aria-label="audit logs table">
            <TableHead>
              <TableRow>
                <TableCell className={classes.indexColumn}>Index</TableCell>
                <TableCell>Timestamp</TableCell>
                <TableCell>Admin / User</TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Target</TableCell>
                <TableCell>Details</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {logList.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No audit logs found.
                    <br />
                    <small style={{ color: '#666', display: 'block', marginTop: 8 }}>
                      Logs are created when admins log in, create/update/delete admins, change
                      password, or delete users. Try performing one of these actions.
                    </small>
                  </TableCell>
                </TableRow>
              ) : (
                logList.map((log, index) => (
                  <TableRow key={log.id || log._id || index}>
                    <TableCell>{(page - 1) * limit + index + 1}</TableCell>
                    <TableCell>
                      {log.insertDate
                        ? new Date(log.insertDate).toLocaleString()
                        : '—'}
                    </TableCell>
                    <TableCell>{log.actorName || log.actorId || '—'}</TableCell>
                    <TableCell>{log.action || '—'}</TableCell>
                    <TableCell>{log.resource || '—'}</TableCell>
                    <TableCell>
                      {typeof log.details === 'object'
                        ? JSON.stringify(log.details)
                        : log.details || '—'}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  )
}

export default AuditLogs
