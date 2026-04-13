const { Parser } = require('json2csv')

exports.userToCSV = (data) => {
  const parser = new Parser({
    fields: ['id', 'email', 'first_name', 'last_name']
  })
  return parser.parse(data)
}