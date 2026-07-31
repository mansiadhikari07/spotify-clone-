const db = require("../config/db");

const User = {

  create: (userData, callback) => {

    const sql = `
      INSERT INTO userEmail
      (
        username,
        email,
        password,
        birth_year,
        birth_month,
        birth_day,
        gender,
        marketing,
        share_data
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        userData.username,
        userData.email,
        userData.password,
        userData.birth_year,
        userData.birth_month,
        userData.birth_day,
        userData.gender,
        userData.marketing,
        userData.share_data
      ],
      callback
    );

  },

  findByEmail: (email, callback) => {

    const sql = `
      SELECT * FROM userEmail
      WHERE email = ?
    `;

    db.query(sql, [email], callback);

  }

};

module.exports = User;