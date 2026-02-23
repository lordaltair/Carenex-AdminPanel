import React, { useState, useEffect, useCallback } from 'react'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import {
  Grid,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@material-ui/core'

// components
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  container: {
    padding: theme.spacing(2),
  },
  card: {
    padding: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
  success: {
    color: theme.palette.success.main,
  },
  error: {
    color: theme.palette.error.main,
  },
}))

function SystemHealth() {
  const classes = useStyle()

  const [health, setHealth] = useState(null)
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)

  const getSystemHealth = useCallback(() => {
    setServerError(null)
    setLoading(true)
    api
      .getSystemHealth()
      .then(res => {
        const data = res.data
        setHealth(data && typeof data === 'object' && !Array.isArray(data) ? data : data?.data || null)
      })
      .catch(err => {
        const status = err.response?.status
        const msg = err.response?.data?.message
        if (status === 400 || status === 403) {
          setServerError(msg || 'Access denied. System Health requires SUPERADMIN.')
        } else if (msg) {
          setServerError(msg)
        } else {
          setServerError('Unable to load system health. Check backend is running.')
        }
        setHealth(null)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    getSystemHealth()
  }, [getSystemHealth])

  if (loading) return <Loading message="Loading system health..." />

  return (
    <Grid container spacing={1}>
      <Grid item xs={12}>
        <Button variant="outlined" color="primary" onClick={getSystemHealth}>
          Refresh
        </Button>
      </Grid>
      <Grid item xs={12} md={6}>
        <AlertResponse message={serverError} />
      </Grid>
      {health && (
        <Grid item xs={12}>
          <Paper className={classes.card}>
            <Typography variant="h6" gutterBottom>
              System Health
            </Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              style={{ marginBottom: 16 }}
            >
              Last check: {new Date().toLocaleString()}
            </Typography>
            <Table size="small">
              <TableBody>
                {Object.entries(health)
                  .filter(([, value]) => value != null && typeof value !== 'object')
                  .map(([key, value]) => {
                    const label = key
                      .replace(/([A-Z])/g, ' $1')
                      .replace(/^./, s => s.toUpperCase())
                    let cellClass
                    if (key === 'apiStatus') {
                      cellClass = value === 'ok' ? classes.success : classes.error
                    }
                    return (
                      <TableRow key={key}>
                        <TableCell>{label}</TableCell>
                        <TableCell className={cellClass}>
                          {key.toLowerCase().includes('cost') && typeof value === 'number'
                            ? `$${value}`
                            : String(value)}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                {Object.entries(health).filter(([, v]) => v != null && typeof v !== 'object').length === 0 && (
                  <TableRow>
                    <TableCell colSpan={2} align="center">
                      No health data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      )}
    </Grid>
  )
}

export default SystemHealth
