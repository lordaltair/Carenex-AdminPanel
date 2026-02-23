import React, { useState } from 'react'
import PropTypes from 'prop-types'

// material-ui/core
import { makeStyles } from '@material-ui/core/styles'
import { Button, IconButton } from '@material-ui/core'

// material-ui/icons
import DeleteIcon from '@material-ui/icons/Delete'

// components
import AlertResponse from 'components/AlertResponse/AlertResponse'

// utils
import api from 'utils/api'

const useStyle = makeStyles({
  fileInput: {
    display: 'none',
  },
})

function FileInputWrapper({ id, label, type, onChange, value, ...other }) {
  const classes = useStyle()

  const [serverError, setServerError] = useState(null)

  const postUploadFile = base64 => {
    api
      .postUploadFile({
        urlParams: { type },
        data: { data: base64 },
      })
      .then(res => {
        onChange(res.data)
      })
      .catch(err => {
        if (err.response && err.response.data) {
          setServerError(err.response.data.message)
        }
      })
  }

  const handleFileChange = e => {
    e.preventDefault()
    const reader = new FileReader()
    const file = e.target.files[0]
    reader.onloadend = () => {
      postUploadFile(reader.result)
    }
    if (file) {
      reader.readAsDataURL(file)
    }
  }

  const handleClearInput = () => {
    document.getElementById(id).value = null
    onChange(null)
  }

  return (
    <>
      <label htmlFor={id}>
        <Button color="default" variant="outlined" component="span">
          {label}
        </Button>
        <input
          type="file"
          accept={`${type}/*`}
          id={id}
          onChange={handleFileChange}
          className={classes.fileInput}
          {...other}
        />
      </label>
      {value && (
        <IconButton onClick={handleClearInput}>
          <DeleteIcon />
        </IconButton>
      )}
      <AlertResponse message={serverError} />
    </>
  )
}

FileInputWrapper.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
}

export default FileInputWrapper
