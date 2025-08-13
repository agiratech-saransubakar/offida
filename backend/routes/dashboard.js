const express = require('express');
const router = express.Router();

// Get all assets
router.get('/assets', async (req, res) => {
  try {
    const [rows] = await req.db.execute('SELECT * FROM assets');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get available assets
router.get('/available', async (req, res) => {
  try {
    const [rows] = await req.db.execute('SELECT * FROM assets WHERE status = "Available"');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get IPs (assigned vs free) - Assume a table or logic for IP pool; simplified
router.get('/ips', async (req, res) => {
  try {
    const [assigned] = await req.db.execute('SELECT static_ip FROM assets WHERE static_ip IS NOT NULL');
    // Assume IP pool from env or DB; placeholder
    const allIps = ['192.168.1.10', '192.168.1.11']; // Fetch from DB in real
    const freeIps = allIps.filter(ip => !assigned.some(a => a.static_ip === ip));
    res.json({ assigned: assigned.map(a => a.static_ip), free: freeIps });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get suspicious devices
router.get('/suspicious', async (req, res) => {
  try {
    const [rows] = await req.db.execute('SELECT * FROM suspicious_devices WHERE status = "Suspicious"');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

