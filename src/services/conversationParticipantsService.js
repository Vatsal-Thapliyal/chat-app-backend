const pool = require('../config/db');

const createConversationParticipantsTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS conversation_participants (
      id SERIAL PRIMARY KEY,
      conversation_id INT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE (conversation_id, user_id)
    );
  `;
  await pool.query(query);
};

module.exports = { createConversationParticipantsTable };
