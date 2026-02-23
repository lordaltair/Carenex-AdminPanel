import React, { useState, useEffect } from 'react'
import { BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar } from 'recharts'
import { Link } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Grid, Paper, Typography } from '@material-ui/core'

// material-ui/icons
import MailOutlineIcon from '@material-ui/icons/MailOutline'

// components
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  root: {
    maxWidth: '925px',
  },
  depositContext: {
    flex: 1,
  },
  cardPaper: {
    padding: theme.spacing(2),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
    height: 160,
  },
  chartPaper: {
    padding: theme.spacing(2),
    width: 'fit-content',
  },
  title: {
    display: 'flex',
    alignItems: 'center',
  },
  icon: {
    marginRight: theme.spacing(1),
  },
  new: {
    marginBottom: theme.spacing(1),
  },
  link: {
    textDecoration: 'none',
    display: 'inline-block',
    color: theme.palette.primary.main,
  },
}))

function Desktop() {
  const classes = useStyle()

  const [userList, setUserList] = useState([])
  const [sessionList, setSessionList] = useState([])
  const [sessionChartData, setSessionChartData] = useState([])
  // const [agentList, setAgentList] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      api.getUserList(),
      api.getSessionList(),
      // api.getAgentList(),
    ])
      .then(([usersRes, sessionsRes]) => {
        setUserList(usersRes.data)
        setSessionList(sessionsRes.data)
        // setAgentList(agentsRes.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const dateArray = []
    for (let i = 29; i > -2; i -= 1) {
      const start = new Date()
      dateArray.push(
        new Date(start.getFullYear(), start.getMonth(), start.getDate() - i),
      )
    }
    const data = []
    for (let i = 0; i < 30; i += 1) {
      const today = new Date(dateArray[i])
      const tomorrow = new Date(dateArray[i + 1])
      const todayRecords = sessionList.filter(ai => {
        const aiDate = new Date(ai.insertDate)
        if (
          aiDate.getTime() > today.getTime() &&
          aiDate.getTime() < tomorrow.getTime()
        ) {
          return true
        }
        return false
      })
      data.push({
        date: dateArray[i],
        records: todayRecords,
      })
    }
    setSessionChartData(data)
  }, [sessionList])

  useEffect(() => {
    api
      .getAnalytics()
      .then(res => setAnalytics(res.data))
      .catch(() => setAnalytics(null))
  }, [])

  if (loading) return <Loading message="Loading dashboard..." />

  return (
    <Grid container spacing={1} className={classes.root}>
      <Grid container spacing={1} className={classes.root}>
        <Grid item xs={12} sm={6} md={4}>
          <Paper className={classes.cardPaper}>
            <Typography
              component="h2"
              variant="h6"
              color="secondary"
              gutterBottom
              className={classes.title}
            >
              <MailOutlineIcon className={classes.icon} /> Users
            </Typography>
            <Typography component="p" variant="h5" gutterBottom>
              Last 7 days:{' '}
              {
                userList.filter(user => {
                  const userDate = new Date(user.insertDate)
                  const sevenDaysAgo = new Date()
                  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
                  return userDate >= sevenDaysAgo
                }).length
              }
            </Typography>
            <Typography
              color="textSecondary"
              className={classes.depositContext}
            >
              Total Users: {userList.length}
            </Typography>
            <div>
              <Link to="/user" className={classes.link}>
                View
              </Link>
            </div>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper className={classes.cardPaper}>
            <Typography
              component="h2"
              variant="h6"
              // color="secondary"
              gutterBottom
              className={classes.title}
              style={{ color: 'seagreen' }}
            >
              <MailOutlineIcon className={classes.icon} /> Sessions
            </Typography>
            <Typography component="p" variant="h5" gutterBottom>
              Last 7 days:{' '}
              {
                sessionList.filter(session => {
                  const sessionDate = new Date(session.insertDate)
                  const sevenDaysAgo = new Date()
                  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
                  return sessionDate >= sevenDaysAgo
                }).length
              }
            </Typography>
            <Typography
              color="textSecondary"
              className={classes.depositContext}
            >
              Total Sessions: {sessionList.length}
            </Typography>
            <div>
              <Link to="/session" className={classes.link}>
                View
              </Link>
            </div>
          </Paper>
        </Grid>
        {/* <Grid item xs={12} sm={6} md={4}>
          <Paper className={classes.cardPaper}>
            <Typography
              component="h2"
              variant="h6"
              gutterBottom
              className={classes.title}
              style={{ color: 'darkred' }}
            >
              <MailOutlineIcon className={classes.icon} /> Agents
            </Typography>
            <Typography component="p" variant="h5" gutterBottom>
              Total Agents: {agentList.length}
            </Typography>
            <Typography
              color="textSecondary"
              className={classes.depositContext}
            >
              &nbsp;
            </Typography>
            <div>
              <Link to="/agent" className={classes.link}>
                View
              </Link>
            </div>
          </Paper>
        </Grid> */}
        {analytics && (
          <>
            {analytics.transcriptionMinutes != null && (
              <Grid item xs={12} sm={6} md={4}>
                <Paper className={classes.cardPaper}>
                  <Typography
                    component="h2"
                    variant="h6"
                    gutterBottom
                    className={classes.title}
                    style={{ color: '#1976d2' }}
                  >
                    <MailOutlineIcon className={classes.icon} /> Transcription
                  </Typography>
                  <Typography component="p" variant="h5" gutterBottom>
                    {analytics.transcriptionMinutes} min
                  </Typography>
                  <Typography
                    color="textSecondary"
                    className={classes.depositContext}
                  >
                    Minutes used
                  </Typography>
                </Paper>
              </Grid>
            )}
            {analytics.totalReports != null && (
              <Grid item xs={12} sm={6} md={4}>
                <Paper className={classes.cardPaper}>
                  <Typography
                    component="h2"
                    variant="h6"
                    gutterBottom
                    className={classes.title}
                    style={{ color: '#2e7d32' }}
                  >
                    <MailOutlineIcon className={classes.icon} /> Reports
                  </Typography>
                  <Typography component="p" variant="h5" gutterBottom>
                    {analytics.totalReports}
                  </Typography>
                  <Typography
                    color="textSecondary"
                    className={classes.depositContext}
                  >
                    Reports generated
                  </Typography>
                </Paper>
              </Grid>
            )}
            {analytics.aiTokenUsage != null && (
              <Grid item xs={12} sm={6} md={4}>
                <Paper className={classes.cardPaper}>
                  <Typography
                    component="h2"
                    variant="h6"
                    gutterBottom
                    className={classes.title}
                    style={{ color: '#ed6c02' }}
                  >
                    <MailOutlineIcon className={classes.icon} /> AI Tokens
                  </Typography>
                  <Typography component="p" variant="h5" gutterBottom>
                    {analytics.aiTokenUsage.toLocaleString?.() ?? analytics.aiTokenUsage}
                  </Typography>
                  <Typography
                    color="textSecondary"
                    className={classes.depositContext}
                  >
                    Token usage
                  </Typography>
                </Paper>
              </Grid>
            )}
          </>
        )}
      </Grid>
      <Grid item xs={12}>
        <Paper className={classes.chartPaper}>
          <Typography
            component="h2"
            variant="h6"
            // color="secondary"
            gutterBottom
            className={classes.title}
          >
            <MailOutlineIcon className={classes.icon} /> Sessions in last 30
            days
          </Typography>
          <BarChart
            width={800}
            height={400}
            data={sessionChartData.map(item => ({
              date: new Date(item.date).toISOString().slice(5, 10),
              count: item.records.length || null,
            }))}
            // data={sessionChartData}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis dataKey="count" domain={[1, 'dataMax + 1']} />
            <Tooltip />
            <Bar
              dataKey="count"
              // stroke="#556cd6"
              fill="seagreen"
              // strokeWidth={2}
              // dot={false}
              animationDuration={0.5 * 1000}
            />
          </BarChart>
        </Paper>
      </Grid>
    </Grid>
  )
}

export default Desktop
