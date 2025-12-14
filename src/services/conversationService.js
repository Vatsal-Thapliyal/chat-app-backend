const pool = require('../config/db');

const createConversationTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS conversations (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `;
  await pool.query(query);
};

module.exports = { createConversationTable };
