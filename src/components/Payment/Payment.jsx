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
  // IconButton,
  // Button,
} from '@material-ui/core'

// material-ui/icons
// import EditIcon from '@material-ui/icons/Edit'
// import CheckIcon from '@material-ui/icons/Check'

// components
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

function Payment() {
  const classes = useStyle()

  const [paymentList, setPaymentList] = useState([])
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading] = useState(true)

  const getPaymentList = useCallback(() => {
    setLoading(true)
    api
      .getPaymentList()
      .then(res => {
        setPaymentList(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    getPaymentList()
  }, [getPaymentList])

  if (loading) return <Loading message="Loading payments..." />

  return (
    <Grid container spacing={1}>
      {/* <Grid item xs={12} className={classes.spaceBetween}>
        <LinkWrapper to="/payment/edit">
          <Button variant="contained" color="secondary">
            New
          </Button>
        </LinkWrapper>
      </Grid> */}
      <Grid item xs={12} md={6}>
        <AlertResponse message={serverError} />
      </Grid>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table className={classes.table} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell className={classes.indexColumn}>Index</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Transaction ID</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paymentList.map((payment, index) => (
                <TableRow key={payment._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{payment?.user?.email ?? '—'}</TableCell>
                  <TableCell>${payment.amount}</TableCell>
                  <TableCell>
                    {new Date(payment.insertDate).toISOString().slice(0, 10)}
                  </TableCell>
                  <TableCell>{payment.checkoutSessionId}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  )
}

export default Payment
