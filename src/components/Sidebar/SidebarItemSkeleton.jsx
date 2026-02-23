import React from 'react'

// @material-ui/core
import { makeStyles } from '@material-ui/core/styles'

// material-ui/lab
import { Skeleton } from '@material-ui/lab'

const useStyle = makeStyles(theme => ({
  sidebarItemSkeleton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${theme.spacing(1)}px ${theme.spacing(2)}px`,
  },
}))

function SidebarItemSkeleton() {
  const classes = useStyle()
  return (
    <div className={classes.sidebarItemSkeleton}>
      <Skeleton animation="wave" variant="circle" width={30} height={30} />
      <Skeleton animation="wave" variant="text" width="75%" height={18} />
    </div>
  )
}

export default SidebarItemSkeleton
