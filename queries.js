import pg from 'pg'
const { Pool } = pg

const pool = new Pool({
  user: 'me',
  host: 'localhost',
  database: 'api',
  password: 'password',
  port: 5432,
})

// GET all users
const getUsers = async (req, res) => {
  const results = await pool.query('SELECT * FROM users ORDER BY id ASC')
  res.status(200).json(results.rows)
}

// GET user by id
const getUserById = async (req, res) => {
  const id = parseInt(req.params.id)

  const results = await pool.query('SELECT * FROM users WHERE id = $1', [id])
  res.status(200).json(results.rows)
}

// CREATE user
const createUser = async (req, res) => {
  const { name, email } = req.body

  const results = await pool.query(
    'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
    [name, email]
  )

  res.status(201).json(results.rows[0])
}

// UPDATE user
const updateUser = async (req, res) => {
  const id = parseInt(req.params.id)
  const { name, email } = req.body

  await pool.query(
    'UPDATE users SET name = $1, email = $2 WHERE id = $3',
    [name, email, id]
  )

  res.status(200).send(`User updated: ${id}`)
}

// DELETE user
const deleteUser = async (req, res) => {
  const id = parseInt(req.params.id)

  await pool.query('DELETE FROM users WHERE id = $1', [id])

  res.status(200).send(`User deleted: ${id}`)
}

export {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
}