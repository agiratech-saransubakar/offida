const ping = require('ping');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

async function runNetworkCheck(pool) {
  try {
    // Get ARP table for MAC-IP mappings (assumes arp-scan installed)
    const { stdout } = await execPromise(process.env.ARP_SCAN_COMMAND);
    const devices = parseArpOutput(stdout); // Custom parser function

    for (const device of devices) {
      const { ip, mac } = device;
      const [asset] = await pool.execute('SELECT * FROM assets WHERE mac_address = ? OR static_ip = ?', [mac, ip]);
      if (asset.length === 0) {
        await pool.execute(
          'INSERT INTO suspicious_devices (ip, mac_address, timestamp, status) VALUES (?, ?, NOW(), "Suspicious")',
          [ip, mac]
        );
      } else if (asset[0].mac_address !== mac || asset[0].static_ip !== ip) {
        await pool.execute(
          'INSERT INTO suspicious_devices (ip, mac_address, timestamp, status) VALUES (?, ?, NOW(), "Mismatch")',
          [ip, mac]
        );
      } else {
        // Update status if matched and assigned
        if (asset[0].assigned_user) {
          await pool.execute('UPDATE assets SET status = "In-Use" WHERE id = ?', [asset[0].id]);
        }
      }
    }
  } catch (err) {
    console.error('Network check error:', err);
  }
}

// Placeholder parser for arp-scan output (e.g., lines like "192.168.1.10\t00:11:22:33:44:55")
function parseArpOutput(output) {
  return output.split('\n').filter(line => line.includes('\t')).map(line => {
    const [ip, mac] = line.split('\t');
    return { ip, mac };
  });
}

module.exports = { runNetworkCheck };
