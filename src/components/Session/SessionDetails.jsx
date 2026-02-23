import React, { useState, useEffect, useCallback } from 'react'
import { useHistory, useParams } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Paper, Grid, Button, Typography } from '@material-ui/core'

// material-ui/icons
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'

// components
import LinkWrapper from 'components/Link/LinkWrapper'
import DeleteDialog from 'components/DeleteDialog/DeleteDialog'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'
// import TextFieldWrapper from 'components/Input/TextFieldWrapper'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  container: {
    padding: theme.spacing(1),
  },
  submit: {
    marginRight: theme.spacing(1),
  },
  fileInput: {
    display: 'none',
  },
  fileLink: {
    textDecoration: 'none',
  },
  NEW: {
    color: theme.palette.warning.main,
  },
  ACCEPTED: {
    color: theme.palette.success.main,
  },
  REJECTED: {
    color: theme.palette.error.main,
  },
  reply: {
    width: '100%',
  },
  conversation: {
    marginTop: theme.spacing(2),
  },
  message: {
    marginBottom: theme.spacing(1.5),
  },
  messagePatient: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  messageDoctor: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    padding: theme.spacing(1.5, 2),
    borderRadius: 12,
    wordBreak: 'break-word',
  },
  bubblePatient: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    marginLeft: theme.spacing(2),
  },
  bubbleDoctor: {
    backgroundColor: theme.palette.grey[200],
    color: theme.palette.text.primary,
    marginRight: theme.spacing(2),
  },
  speakerLabel: {
    fontSize: '0.75rem',
    fontWeight: 600,
    marginBottom: theme.spacing(0.5),
    opacity: 0.9,
  },
  transcriptHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(1),
  },
  reportSection: {
    marginTop: theme.spacing(2),
  },
  reportPaper: {
    padding: theme.spacing(2, 3),
    backgroundColor: theme.palette.grey[50],
    borderLeft: `4px solid ${theme.palette.primary.main}`,
    marginTop: theme.spacing(1),
  },
  reportContent: {
    whiteSpace: 'pre-wrap',
    fontFamily: 'Georgia, serif',
    lineHeight: 1.7,
    color: theme.palette.text.primary,
  },
  reportParagraph: {
    marginBottom: theme.spacing(1.5),
    '&:last-child': {
      marginBottom: 0,
    },
  },
  reportSectionHeader: {
    fontWeight: 600,
    color: theme.palette.primary.dark,
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(0.5),
    '&:first-child': {
      marginTop: 0,
    },
  },
}))

// Parse transcript into conversation items. Doctor = more turns (asks questions), Patient = fewer.
function parseConversation(utterances, transcript) {
  const rawItems = []

  if (utterances && Array.isArray(utterances) && utterances.length > 0) {
    for (const u of utterances) {
      const s = (u.speaker || '').toString()
      const isA = s === 'A' || /^Speaker\s*A$/i.test(s)
      rawItems.push({ speakerKey: isA ? 'A' : 'B', text: u.text || '' })
    }
  } else if (typeof transcript === 'string' && transcript.trim()) {
    const lines = transcript.split(/\n+/)
    for (const line of lines) {
      const speakerMatch = line.match(/^Speaker\s*([AB])[:\s]+(.+)/i)
      const labelMatch = line.match(/^(Patient|Doctor|User|Agent)[:\s]+(.+)/i)
      const genericMatch = line.match(/^([^:]+):\s*(.+)$/)
      const match = speakerMatch || labelMatch || genericMatch
      if (match) {
        let speakerKey
        if (speakerMatch) {
          speakerKey = speakerMatch[1].toUpperCase()
        } else if (labelMatch) {
          speakerKey = /patient|user/i.test(labelMatch[1]) ? 'A' : 'B'
        } else {
          speakerKey = rawItems.length % 2 === 0 ? 'A' : 'B'
        }
        const text = (speakerMatch?.[2] || labelMatch?.[2] || genericMatch?.[2] || '').trim()
        if (text) rawItems.push({ speakerKey, text })
      } else if (line.trim()) {
        rawItems.push({ speakerKey: rawItems.length % 2 === 0 ? 'A' : 'B', text: line.trim() })
      }
    }
    if (rawItems.length === 0) rawItems.push({ speakerKey: 'A', text: transcript })
  }

  if (rawItems.length === 0) return []

  const countA = rawItems.filter(i => i.speakerKey === 'A').length
  const countB = rawItems.filter(i => i.speakerKey === 'B').length
  const aIsDoctor = countA >= countB

  return rawItems.map(i => {
    const isDoctor = i.speakerKey === 'A' ? aIsDoctor : !aIsDoctor
    return { speaker: isDoctor ? 'Doctor' : 'Patient', text: i.text, isDoctor }
  })
}

function SessionDetails() {
  const classes = useStyle()
  const history = useHistory()
  const { id } = useParams()

  const [transcript, setTranscript] = useState(null)
  const [utterances, setUtterances] = useState(null)
  const [report, setReport] = useState(null)
  const [user, setUser] = useState(null)
  const [agent, setAgent] = useState(null)
  const [serverError, setServerError] = useState(null)
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false)
  const [loading, setLoading] = useState(true)
  const [transcriptVisible, setTranscriptVisible] = useState(true)
  const [reportVisible, setReportVisible] = useState(true)

  const getSession = useCallback(() => {
    setLoading(true)
    api
      .getSession({
        urlParams: {
          id,
        },
      })
      .then(res => {
        const session = res.data
        setTranscript(session.transcript)
        setUtterances(session.utterances)
        setReport(session.report)
        setUser(session.user)
        setAgent(session.agent)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (id) {
      getSession()
    }
  }, [id, getSession])

  const handleDelete = () => {
    setServerError(null)
    api
      .deleteSession({
        urlParams: {
          id,
        },
      })
      .then(() => {
        history.push(`/session`)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
  }

  const hasData = transcript !== null || report !== null || (utterances && utterances.length > 0)

  if (loading) return <Loading message="Loading session..." />
  if (!id) return null

  return (
    <Paper className={classes.container}>
      {(hasData || serverError) && (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Typography variant="h5">Detail Session</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <AlertResponse message={serverError} />
          </Grid>
          <Grid item xs={12} />
          <Grid item xs={12} md={2}>
            <Typography variant="body1">User:</Typography>
          </Grid>
          <Grid item xs={12} md={10}>
            <Typography variant="body1">{user?.email ?? '—'}</Typography>
          </Grid>
          <Grid item xs={12} md={2}>
            <Typography variant="body1">Agent:</Typography>
          </Grid>
          <Grid item xs={12} md={10}>
            <Typography variant="body1">{agent?.name ?? '—'}</Typography>
          </Grid>
          <Grid item xs={12}>
            <div className={classes.transcriptHeader}>
              <Typography variant="subtitle1">Transcript</Typography>
              {(transcript || utterances?.length) && (
                <Button
                  size="small"
                  startIcon={transcriptVisible ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  onClick={() => setTranscriptVisible(v => !v)}
                >
                  {transcriptVisible ? 'Hide' : 'Show'}
                </Button>
              )}
            </div>
          </Grid>
          {transcriptVisible && (
            <Grid item xs={12} className={classes.conversation}>
              {parseConversation(utterances, transcript).map((item, i) => (
                <div
                  key={i}
                  className={item.isDoctor ? classes.messageDoctor : classes.messagePatient}
                >
                  <div className={`${classes.message} ${classes.bubble} ${item.isDoctor ? classes.bubbleDoctor : classes.bubblePatient}`}>
                    <div className={classes.speakerLabel}>{item.speaker}</div>
                    <Typography variant="body2">{item.text}</Typography>
                  </div>
                </div>
              ))}
              {!transcript && !utterances?.length && (
                <Typography variant="body2" color="textSecondary">No transcript</Typography>
              )}
            </Grid>
          )}
          <Grid item xs={12} className={classes.reportSection}>
            <div className={classes.transcriptHeader}>
              <Typography variant="subtitle1">Report</Typography>
              {report && (
                <Button
                  size="small"
                  startIcon={reportVisible ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  onClick={() => setReportVisible(v => !v)}
                >
                  {reportVisible ? 'Hide' : 'Show'}
                </Button>
              )}
            </div>
            {reportVisible && report && (
              <Paper className={classes.reportPaper} elevation={0}>
                <Typography component="div" variant="body1" className={classes.reportContent}>
                  {report.split(/\n\n+/).map((para, i) => {
                    const trimmed = para.trim()
                    if (!trimmed) return null
                    const lines = trimmed.split(/\n/)
                    const firstLine = lines[0] || ''
                    const rest = lines.slice(1).join('\n')
                    const isSectionHeader = /:\s*$/.test(firstLine) && firstLine.length < 80
                    return (
                      <div key={i} className={classes.reportParagraph}>
                        {isSectionHeader && rest ? (
                          <>
                            <div className={classes.reportSectionHeader}>{firstLine}</div>
                            <div>{rest}</div>
                          </>
                        ) : (
                          <div>{trimmed}</div>
                        )}
                      </div>
                    )
                  })}
                </Typography>
              </Paper>
            )}
            {reportVisible && !report && (
              <Typography variant="body2" color="textSecondary">No report</Typography>
            )}
          </Grid>
          <Grid item xs={12} md={2} />
          <Grid item xs={12} />
          <Grid item xs={11}>
            <LinkWrapper to="/session">
              <Button variant="contained" color="default">
                Return
              </Button>
            </LinkWrapper>
          </Grid>
          {id && (
            <Grid item xs={1}>
              <Button
                variant="contained"
                color="default"
                className={classes.submit}
                onClick={() => {
                  setOpenDeleteDialog(true)
                }}
              >
                Delete
              </Button>
            </Grid>
          )}
        </Grid>
      )}
      <DeleteDialog
        title=""
        open={openDeleteDialog}
        handleClose={() => {
          setOpenDeleteDialog(false)
        }}
        handleDelete={() => {
          setOpenDeleteDialog(false)
          handleDelete()
        }}
      />
    </Paper>
  )
}

export default SessionDetails
