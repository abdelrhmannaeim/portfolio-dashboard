// pages/api/projects/[id].js
// PUT    /api/projects/:id  → edit a project
// DELETE /api/projects/:id  → delete a project

import { readData, writeData } from '../../../lib/github';

export default async function handler(req, res) {
  const { id } = req.query;
  const idx = parseInt(id);

  if (isNaN(idx) || idx < 0) {
    return res.status(400).json({ success: false, message: 'Invalid project ID' });
  }

  // ── PUT ──
  if (req.method === 'PUT') {
    const { title, image, link, aosEffect, aosDelay } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }
    if (!link || !link.trim()) {
      return res.status(400).json({ success: false, message: 'Link is required' });
    }

    try {
      const { data, sha } = await readData();

      if (idx >= data.projects.length) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }

      data.projects[idx] = {
        title: title.trim(),
        image: image?.trim() || '',
        link: link.trim(),
        aosEffect: aosEffect || data.projects[idx].aosEffect || 'fade-in-down',
        aosDelay: aosDelay || data.projects[idx].aosDelay || '100',
      };

      await writeData(data, sha);
      return res.status(200).json({ success: true, project: data.projects[idx], message: 'Project updated successfully' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // ── DELETE ──
  if (req.method === 'DELETE') {
    try {
      const { data, sha } = await readData();

      if (idx >= data.projects.length) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }

      const deleted = data.projects.splice(idx, 1)[0];
      await writeData(data, sha);

      return res.status(200).json({ success: true, deleted, message: 'Project deleted successfully' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
