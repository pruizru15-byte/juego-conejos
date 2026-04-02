const db = require('../db');

exports.updateStats = (req, res) => {
  const { username, won } = req.body;
  if (!username || won === undefined) {
    return res.status(400).json({ error: 'Username and won (boolean) are required' });
  }

  const query = won ?
    'UPDATE users SET wins = wins + 1, gamesPlayed = gamesPlayed + 1 WHERE username = ?' :
    'UPDATE users SET losses = losses + 1, gamesPlayed = gamesPlayed + 1 WHERE username = ?';

  db.run(query, [username], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ message: 'Stats updated successfully' });
  });
};

exports.updateProfile = (req, res) => {
  const { username, skin, stripeColor, scenario } = req.body;
  const query = 'UPDATE users SET skin = ?, stripeColor = ?, scenario = ? WHERE username = ?';
  db.run(query, [skin, stripeColor, scenario, username], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ message: 'Profile updated' });
  });
};

exports.getStats = (req, res) => {
  const { username } = req.params;
  const query = 'SELECT username, wins, losses, gamesPlayed, skin, stripeColor, scenario FROM users WHERE username = ?';
  db.get(query, [username], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  });
};

exports.getLeaderboard = (req, res) => {
  const query = 'SELECT username, wins, losses, gamesPlayed FROM users ORDER BY wins DESC LIMIT 10';
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(rows);
  });
};
