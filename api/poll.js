const { Pool } = require('pg');
const { createHash, timingSafeEqual } = require('node:crypto');

let pool;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST' && req.method !== 'DELETE') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ ok: false });
  }

  const vote = req.body;
  if (req.method === 'POST' && !validVote(vote)) {
    return res.status(400).json({ ok: false });
  }
  if (req.method === 'DELETE') {
    const adminPassword = process.env.POLL_ADMIN_PASSWORD;
    if (!adminPassword) return res.status(503).json({ ok: false });
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith('Bearer ') ||
      !timingSafeEqual(digest(authorization.slice(7)), digest(adminPassword))) {
      res.setHeader('WWW-Authenticate', 'Bearer');
      return res.status(401).json({ ok: false });
    }
  }
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return res.status(503).json({ ok: false });

  try {
    if (!pool) {
      pool = new Pool({ connectionString, max: 3, connectionTimeoutMillis: 5000, statement_timeout: 5000 });
      pool.on('error', error => console.error('Poll database connection failed', error.code));
    }
    if (req.method === 'POST') {
      const [first, second = null] = vote.choices;
      await pool.query(
        'INSERT INTO business_poll_votes (id, first_choice, second_choice) VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING',
        [vote.id, first, second]
      );
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const { rowCount } = await pool.query('DELETE FROM business_poll_votes');
      return res.status(200).json({ deleted: rowCount });
    }
    const { rows: [results] } = await pool.query(`
      SELECT COUNT(*) AS voters,
        COUNT(*) FILTER (WHERE 1 IN (first_choice, second_choice)) AS issue_1,
        COUNT(*) FILTER (WHERE 2 IN (first_choice, second_choice)) AS issue_2,
        COUNT(*) FILTER (WHERE 3 IN (first_choice, second_choice)) AS issue_3,
        COUNT(*) FILTER (WHERE 4 IN (first_choice, second_choice)) AS issue_4,
        COUNT(*) FILTER (WHERE 5 IN (first_choice, second_choice)) AS issue_5,
        COUNT(*) FILTER (WHERE 6 IN (first_choice, second_choice)) AS issue_6
      FROM business_poll_votes
    `);
    const counts = [1, 2, 3, 4, 5, 6].map(issue => Number(results[`issue_${issue}`]));
    return res.status(200).json({ voters: Number(results.voters), counts });
  } catch (error) {
    console.error('Poll database query failed', error.code);
    return res.status(503).json({ ok: false });
  }
};

function digest(value) {
  return createHash('sha256').update(value).digest();
}

function validVote(vote) {
  return typeof vote?.id === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(vote.id) &&
    Array.isArray(vote.choices) && vote.choices.length >= 1 && vote.choices.length <= 2 &&
    new Set(vote.choices).size === vote.choices.length &&
    vote.choices.every(choice => Number.isInteger(choice) && choice >= 1 && choice <= 6);
}
