import * as XLSX from 'xlsx'

const getListTitle = (list, _id) => {
  const filteredList = list.filter(listItem => listItem._id === _id)
  if (filteredList && filteredList[0]) {
    return filteredList[0].title
  }
  return _id
}

const getContentListTitle = (list, _id) => {
  const filteredList = list.filter(listItem => listItem._id === _id)
  if (filteredList && filteredList[0]) {
    return filteredList[0].values.title || filteredList[0].values.name
  }
  return _id
}

export const createXLSX = (data, workbookName, fileName) => {
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, workbookName)
  XLSX.writeFile(workbook, `${fileName}.xlsx`)
}

export { getListTitle, getContentListTitle }
