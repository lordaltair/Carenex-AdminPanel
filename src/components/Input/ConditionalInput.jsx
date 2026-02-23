import React, { useContext } from 'react'
import PropTypes from 'prop-types'

// material-ui/core
import { MenuItem, Chip } from '@material-ui/core'

// components
import TextFieldWrapper from 'components/Input/TextFieldWrapper'
import SelectWrapper from 'components/Input/SelectWrapper'
import EditorWrapper from 'components/Input/EditorWrapper'
import FileInputWrapper from 'components/Input/FileInputWrapper'

// context
import AdminContext from 'context/Admin/AdminContext'

// utils
import { getListTitle, getContentListTitle } from 'utils/commonUtils'

function ConditionalInput({
  type,
  name,
  label,
  value,
  onChange,
  options,
  contentList,
  blogList,
  ...other
}) {
  const { admin } = useContext(AdminContext)

  switch (type) {
    case 'text':
      return (
        <TextFieldWrapper
          name={name}
          label={label}
          value={value}
          onChange={event => {
            onChange(event.target.value)
          }}
          {...other}
        />
      )
    case 'textarea':
      return (
        <TextFieldWrapper
          multiline
          rows={6}
          rowsMax={6}
          name={name}
          label={label}
          value={value}
          onChange={event => {
            onChange(event.target.value)
          }}
          {...other}
        />
      )
    case 'number':
      return (
        <TextFieldWrapper
          name={name}
          label={label}
          value={value}
          type="number"
          onChange={event => {
            onChange(event.target.value)
          }}
          {...other}
        />
      )
    case 'select':
      return (
        <SelectWrapper
          label={label}
          labelId={`${name}Label`}
          id={name}
          name={name}
          value={value}
          onChange={event => {
            onChange(event.target.value)
          }}
          {...other}
        >
          {options.map(option => (
            <MenuItem value={option} key={option}>
              {option}
            </MenuItem>
          ))}
        </SelectWrapper>
      )
    case 'content':
      return (
        <SelectWrapper
          label={label}
          labelId={`${name}Label`}
          id={name}
          name={name}
          value={value}
          multiple
          onChange={event => {
            onChange(event.target.value)
          }}
          renderValue={selected => (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
              }}
            >
              {selected.map(selectedId => (
                <Chip
                  key={selectedId}
                  label={getContentListTitle(contentList, selectedId)}
                  style={{
                    margin: '2px',
                  }}
                />
              ))}
            </div>
          )}
          MenuProps={{
            PaperProps: {
              style: {
                maxHeight: 48 * 4.5 + 8,
                width: 250,
              },
            },
          }}
          {...other}
        >
          {contentList.map(content => (
            <MenuItem value={content._id} key={content._id}>
              {content.values.title || content.values.name}
            </MenuItem>
          ))}
        </SelectWrapper>
      )
    case 'blog':
      return (
        <SelectWrapper
          label={label}
          labelId={`${name}Label`}
          id={name}
          name={name}
          value={value}
          multiple
          onChange={event => {
            onChange(event.target.value)
          }}
          renderValue={selected => (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
              }}
            >
              {selected.map(selectedId => (
                <Chip
                  key={selectedId}
                  label={getListTitle(blogList, selectedId)}
                  style={{
                    margin: '2px',
                  }}
                />
              ))}
            </div>
          )}
          MenuProps={{
            PaperProps: {
              style: {
                maxHeight: 48 * 4.5 + 8,
                width: 250,
              },
            },
          }}
          {...other}
        >
          {blogList.map(blog => (
            <MenuItem value={blog._id} key={blog._id}>
              {blog.title}
            </MenuItem>
          ))}
        </SelectWrapper>
      )
    case 'editor':
      return (
        <EditorWrapper
          label={label}
          value={value}
          onEditorChange={content => {
            onChange(content)
          }}
        />
      )
    case 'image':
      return (
        <>
          {value && (
            <img
              alt="Image"
              src={`${admin?.project?.siteUrl}${value}/267x200`}
              style={{ maxWidth: '100%', maxHeight: '200px' }}
            />
          )}
          <FileInputWrapper
            id={name}
            label={`Upload ${label}`}
            type="image"
            value={value}
            onChange={url => {
              onChange(url)
            }}
          />
        </>
      )
    case 'file':
      return (
        <>
          <FileInputWrapper
            id={name}
            label={`Upload ${label}`}
            type="application"
            value={value}
            onChange={url => {
              onChange(url)
            }}
          />
          {value && (
            <a
              href={`${admin?.project?.siteUrl}${value}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {value}
            </a>
          )}
        </>
      )
    case 'video':
      return (
        <>
          <FileInputWrapper
            id={name}
            label={`Upload ${label}`}
            type="video"
            value={value}
            onChange={url => {
              onChange(url)
            }}
          />
          {value && (
            <a
              href={`${admin?.project?.siteUrl}${value}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {value}
            </a>
          )}
        </>
      )
    case 'audio':
      return (
        <>
          <FileInputWrapper
            id={name}
            label={`Upload ${label}`}
            type="audio"
            value={value}
            onChange={url => {
              onChange(url)
            }}
          />
          {value && (
            <a
              href={`${admin?.project?.siteUrl}${value}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {value}
            </a>
          )}
        </>
      )
    case 'boolean':
      break
    case 'checkbox':
      break
    case 'radio':
      break
    default:
      break
  }
}

ConditionalInput.propTypes = {
  type: PropTypes.string.isRequired,
}

export default ConditionalInput
