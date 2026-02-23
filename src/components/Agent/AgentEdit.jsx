import React, { useState, useEffect } from 'react'
import { useHistory, useParams } from 'react-router-dom'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Paper, Grid, Button, Typography } from '@material-ui/core'

// components
import TextFieldWrapper from 'components/Input/TextFieldWrapper'
import LinkWrapper from 'components/Link/LinkWrapper'
import AlertResponse from 'components/AlertResponse/AlertResponse'
import Loading from 'components/Loading/Loading'

// utils
import api from 'utils/api'

const useStyle = makeStyles(theme => ({
  container: {
    padding: theme.spacing(1),
  },
  submit: {
    marginRight: theme.spacing(1),
  },
  modal: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paper: {
    backgroundColor: theme.palette.background.paper,
    // border: '2px solid #000',
    // boxShadow: theme.shadows[5],
    padding: theme.spacing(2, 4, 3),
  },
}))

function AgentEdit() {
  const classes = useStyle()
  const history = useHistory()
  const { id } = useParams()

  const [name, setName] = useState('')
  const [template, setTemplate] = useState('')
  const [reportPrompt, setReportPrompt] = useState('')
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(!!id)

  useEffect(() => {
    const getAgent = () => {
      setLoading(true)
      api
        .getAgent({
          urlParams: {
            id,
          },
        })
        .then(res => {
          const agent = res.data
          setName(agent.name)
          setTemplate(agent.template)
          setReportPrompt(agent.reportPrompt)
        })
        .catch(err => {
          if (err.response && err.response.data) {
            setServerError(err.response.data.message)
          }
        })
        .finally(() => setLoading(false))
    }

    if (id) {
      getAgent()
    } else {
      setLoading(false)
    }
  }, [id])

  const handleSubmit = event => {
    event.preventDefault()
    setServerError(null)
    api
      .patchPostAgent({
        urlParams: {
          id,
        },
        data: {
          name,
          template,
          reportPrompt,
        },
      })
      .then(() => {
        history.push('/agent')
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
  }

  if (loading) return <Loading message="Loading agent..." />

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Paper className={classes.container}>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Typography variant="h5">{id ? `Edit` : `New`}</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextFieldWrapper
                label="Name"
                id="name"
                name="name"
                value={name}
                onChange={event => {
                  setName(event.target.value)
                }}
                required
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <TextFieldWrapper
                multiline
                rows={8}
                rowsMax={8}
                label="Template"
                id="template"
                name="template"
                value={template}
                onChange={event => {
                  setTemplate(event.target.value)
                }}
                required
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <TextFieldWrapper
                multiline
                rows={8}
                rowsMax={8}
                label="Report Prompt"
                id="reportPrompt"
                name="reportPrompt"
                value={reportPrompt}
                onChange={event => {
                  setReportPrompt(event.target.value)
                }}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <AlertResponse message={serverError} />
            </Grid>
            <Grid item xs={11}>
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                className={classes.submit}
              >
                Submit
              </Button>
              <LinkWrapper to="/agent">
                <Button variant="contained" color="default">
                  Cancel
                </Button>
              </LinkWrapper>
            </Grid>
          </Grid>
        </Paper>
      </form>
    </>
  )
}

export default AgentEdit
