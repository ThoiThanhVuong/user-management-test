const {Pool} = require("pg");

require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'user_management',
    password: process.env.DB_PASSWORD || '123456',
    port: process.env.DB_PORT || 5432
})
const connectDB = async () => {
  try {
    const client = await pool.connect()
    console.log('Connected to PostgreSQL successfully')
    client.release()
  } catch (err) {
    console.error('Failed to connect to PostgreSQL:', err.message)
    process.exit(1)
  }
}
module.exports = {pool,connectDB};