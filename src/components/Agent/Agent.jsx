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
  Button,
} from '@material-ui/core'

// material-ui/icons
import EditIcon from '@material-ui/icons/Edit'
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

function Agent() {
  const classes = useStyle()

  const [agentList, setAgentList] = useState([])
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)

  const getAgentList = useCallback(() => {
    setLoading(true)
    api
      .getAgentList()
      .then(res => {
        setAgentList(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    getAgentList()
  }, [getAgentList])

  return loading ? (
    <Loading message="Loading agents..." />
  ) : (
    <Grid container spacing={1}>
      <Grid item xs={12} className={classes.spaceBetween}>
        <LinkWrapper to="/agent/edit">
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
                <TableCell>Name</TableCell>
                <TableCell>Template</TableCell>
                <TableCell>Report Prompt</TableCell>
                <TableCell className={classes.actionsColumn}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {agentList.map((agent, index) => (
                <TableRow key={agent._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{agent.name}</TableCell>
                  <TableCell>{agent.template?.slice(0, 100)}</TableCell>
                  <TableCell>{agent.reportPrompt?.slice(0, 100)}</TableCell>
                  <TableCell>
                    <div className={classes.statusIconBox}>
                      <LinkWrapper to={`/agent/edit/${agent._id}`}>
                        <IconButton>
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
    </Grid>
  )
}

export default Agent
