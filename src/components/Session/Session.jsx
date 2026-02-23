import React, { useState, useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'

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
import VisibilityIcon from '@material-ui/icons/Visibility'
// import CheckIcon from '@material-ui/icons/Check'

// components
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'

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
}))

function Session() {
  const classes = useStyle()
  const location = useLocation()

  const [sessionList, setSessionList] = useState([])
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)

  const emailFilter = new URLSearchParams(location.search).get('email')
  const displayedSessions = emailFilter
    ? sessionList.filter(
        session => session?.user?.email?.toLowerCase() === emailFilter.toLowerCase(),
      )
    : sessionList

  const getSessionList = useCallback(() => {
    setLoading(true)
    api
      .getSessionList()
      .then(res => {
        setSessionList(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    getSessionList()
  }, [getSessionList])

  return loading ? (
    <Loading message="Loading sessions..." />
  ) : (
    <Grid container spacing={1}>
      {emailFilter && (
        <Grid item xs={12}>
          <LinkWrapper to="/session">
            <Button variant="outlined" color="primary" size="small">
              View all sessions
            </Button>
          </LinkWrapper>
        </Grid>
      )}
      <Grid item xs={12} md={6}>
        <AlertResponse message={serverError} />
      </Grid>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table className={classes.table} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell className={classes.indexColumn}>Index</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Agent</TableCell>
                <TableCell>Transcript</TableCell>
                <TableCell>Report</TableCell>
                <TableCell className={classes.actionsColumn}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayedSessions.map((session, index) => (
                <TableRow key={session._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    {session.insertDate
                      ? new Date(session.insertDate).toISOString().slice(0, 10)
                      : '—'}
                  </TableCell>
                  <TableCell>{session?.user?.email ?? '—'}</TableCell>
                  <TableCell>{session?.agent?.name ?? '—'}</TableCell>
                  <TableCell>{session.transcript?.slice(0, 100)}</TableCell>
                  <TableCell>{session.report?.slice(0, 100)}</TableCell>
                  <TableCell>
                    <div className={classes.statusIconBox}>
                      <LinkWrapper to={`/session/detail/${session._id}`}>
                        <IconButton title="View details">
                          <VisibilityIcon />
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
    </Grid>
  )
}

export default Session
