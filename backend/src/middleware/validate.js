export default (schema) => (req, res, next) => {
  const data = { body: req.body, query: req.query, params: req.params }
  const result = schema.safeParse(data)
  if (!result.success) {
    return res.status(400).json({ error: { message: result.error.errors.map(e => e.message).join(', ') } })
  }
  // Replace with parsed data to ensure types/transformations
  req.body = result.data.body
  req.query = result.data.query
  req.params = result.data.params
  next()
}
