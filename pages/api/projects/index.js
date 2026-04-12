// pages/api/projects/index.js
// GET  /api/projects  → returns all projects
// POST /api/projects  → adds a new project

import { readData, writeData } from '../../../lib/github';

export default async function handler(req, res) {

  // ── GET ──
  if (req.method === 'GET') {
    try {
      const { data } = await readData();
      return res.status(200).json({ success: true, projects: data.projects });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // ── POST ──
  if (req.method === 'POST') {
    const { title, image, link, aosEffect, aosDelay } = req.body;

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }
    if (!link || !link.trim()) {
      return res.status(400).json({ success: false, message: 'Link is required' });
    }

    try {
      const { data, sha } = await readData();

      const newProject = {
        title: title.trim(),
        image: image?.trim() || '',
        link: link.trim(),
        aosEffect: aosEffect || 'fade-in-down',
        aosDelay: aosDelay || '100',
      };

      data.projects.push(newProject);
      await writeData(data, sha);

      return res.status(201).json({ success: true, project: newProject, message: 'Project added successfully' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
