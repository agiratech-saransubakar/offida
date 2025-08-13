const express = require('express');
const router = express.Router();

// Submit request or surrender
router.post('/', async (req, res) => {
  const { user_id, asset_type, reason, is_surrender } = req.body;
  try {
    const [result] = await req.db.execute(
      'INSERT INTO requests (user_id, asset_type, reason, status) VALUES (?, ?, ?, ?)',
      [user_id, asset_type, reason, 'Pending']
    );
    if (is_surrender) {
      // Link to surrender logic if needed
    }
    res.status(201).json({ request_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve/Reject request
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { status, assigned_asset } = req.body;
  try {
    await req.db.execute('UPDATE requests SET status = ? WHERE request_id = ?', [status, id]);
    if (status === 'Approved' && assigned_asset) {
      await req.db.execute('UPDATE assets SET assigned_user = (SELECT user_id FROM requests WHERE request_id = ?), status = "In-Use" WHERE id = ?', [id, assigned_asset]);
    }
    res.json({ message: 'Request updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
