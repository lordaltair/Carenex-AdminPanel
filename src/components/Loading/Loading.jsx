import React from 'react'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Box, CircularProgress, Typography } from '@material-ui/core'

const useStyle = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(4),
    minHeight: 120,
  },
  progress: {
    marginBottom: theme.spacing(2),
  },
}))

function Loading({ message }) {
  const classes = useStyle()

  return (
    <Box className={classes.root}>
      <CircularProgress className={classes.progress} />
      {message && (
        <Typography variant="body2" color="textSecondary">
          {message}
        </Typography>
      )}
    </Box>
  )
}

export default Loading
