const express = require('express');
const router = express.Router();

// Manual create asset
router.post('/', async (req, res) => {
  const { id, type, name, mac_address, static_ip, status } = req.body;
  try {
    await req.db.execute(
      'INSERT INTO assets (id, type, name, mac_address, static_ip, status) VALUES (?, ?, ?, ?, ?, ?)',
      [id, type, name, mac_address, static_ip, status || 'Available']
    );
    res.status(201).json({ message: 'Asset created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Surrender asset
router.post('/surrender', async (req, res) => {
  const { asset_id } = req.body;
  try {
    const [rows] = await req.db.execute('SELECT ownership_history FROM assets WHERE id = ?', [asset_id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Asset not found' });

    let history = rows[0].ownership_history || [];
    history.push({ user_id: req.body.user_id, date: new Date().toISOString() }); // Assume user_id from auth

    await req.db.execute(
      'UPDATE assets SET status = "Available", assigned_user = NULL, ownership_history = ? WHERE id = ?',
      [JSON.stringify(history), asset_id]
    );
    res.json({ message: 'Asset surrendered' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update asset (e.g., repair, manual MAC update)
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
  const values = [...Object.values(updates), id];
  try {
    await req.db.execute(`UPDATE assets SET ${fields} WHERE id = ?`, values);
    res.json({ message: 'Asset updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
