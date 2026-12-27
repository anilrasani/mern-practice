const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

pool.query('SELECT NOW()')
  .then(() => console.log('Postgres connected'))
  .catch((err) => console.error('Postgres failed:', err.message));

module.exports = pool;
