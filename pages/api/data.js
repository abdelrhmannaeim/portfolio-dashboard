// pages/api/data.js
// GET  /api/data        → returns full data.json
// PUT  /api/data        → updates full data.json (for contact, hero, services, about)

import { readData, writeData } from '../../lib/github';

export default async function handler(req, res) {

  // ── GET ──
  if (req.method === 'GET') {
    try {
      const { data } = await readData();
      return res.status(200).json({ success: true, data });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // ── PUT ──
  if (req.method === 'PUT') {
    const { section, value } = req.body;

    const allowedSections = ['hero', 'contact', 'services', 'about', 'customers'];
    if (!allowedSections.includes(section)) {
      return res.status(400).json({ success: false, message: 'Invalid section' });
    }

    try {
      const { data, sha } = await readData();
      data[section] = value;
      await writeData(data, sha);
      return res.status(200).json({ success: true, message: `${section} updated successfully` });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
