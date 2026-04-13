const {pool} = require("../config/db");

exports.getAllUsers = async(page = 1, limit = 5, sortBy = 'id', sortOrder = 'DESC')=>{
    const allowedColumns = ['id', 'email', 'first_name', 'last_name'];
    const column = allowedColumns.includes(sortBy) ? sortBy : 'id';
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const offset = (page - 1) * limit;
    const users = await pool.query(
        `SELECT * FROM users WHERE deleted=false ORDER BY ${column} ${order} LIMIT $1 OFFSET $2`,
        [limit, offset]
    );
    const countResult = await pool.query(
        'SELECT COUNT(*) FROM users WHERE deleted=false'
    );
    return {
        rows: users.rows,
        total: parseInt(countResult.rows[0].count)
    };
}

exports.createUser =async(data)=>{
    const {email,firstName,lastName,password}= data;
    const result = await pool.query(
        `INSERT INTO users(email,first_name,last_name,password)
         Values($1,$2,$3,$4)
         returning
        *`,
        [email,firstName,lastName,password]
    )
    return result.rows[0];
}
exports.deleteUser =async(id)=>{
    await pool.query(
        'UPDATE users SET deleted=true WHERE id=$1',
        [id]
    )
}

exports.getExportUsers =async(ids)=>{
    const result = await pool.query(
        `SELECT id,email,first_name,last_name
         FROM users
         WHERE id =Any($1)`,
         [ids]
    );
    return result.rows;
}