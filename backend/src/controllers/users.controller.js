const pool = require('../config/db');

exports.getUsers = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT id,name,phone,location FROM users ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Could not fetch users' });
  }
};


exports.getUserById = async (req, res) => {
  const { id } = req.params;
  // 1. query with WHERE id = $1, passing [id]
  // 2. if rows.length is 0, return 404
  // 3. send the first row
try{
    const {rows} = await pool.query('select id,name,phone,location FROM users  where id = $1',[id]);
    if (rows.length === 0){
        return res.status(400).json({message:'User not found !!'});

    }
    res.json(rows[0]);
}
catch(err){
    console.log(err.message);
    res.status(500).json({message:'could fethc the user !!'});
}

};