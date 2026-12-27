// Simple and Fast Starter Code Example for a 3D CAD Platform Backend
// Tech Stack: Node.js, Express, and JSON schema concepts for CAD model metadata &amp; geometry representation

const express = require('express');
const app = express();
app.use(express.json());

const projects = new Map();

// 1. Create a new CAD Project
app.post('/api/projects', (req, res) =&gt; {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Project name is required' });
  }
  
  const projectId = 'proj_' + Date.now();
  const newProject = {
    id: projectId,
    name,
    description: description || '',
    createdAt: new Date().toISOString(),
    components: []
  };

  projects.set(projectId, newProject);
  res.status(201).json(newProject);
});

// 2. Add a 3D Component to a Project
app.post('/api/projects/:id/components', (req, res) =&gt; {
  const project = projects.get(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  const { componentName, geometryType, parameters, transform } = req.body;
  const component = {
    id: 'comp_' + Date.now(),
    componentName: componentName || 'Unnamed Part',
    geometryType: geometryType || 'box',
    parameters: parameters || { width: 1, height: 1, depth: 1 },
    transform: transform || { position: [0, 0, 0], rotation: [0, 0, 0] }
  };

  project.components.push(component);
  res.status(201).json(component);
});

// 3. Get Project details
app.get('/api/projects/:id', (req, res) =&gt; {
  const project = projects.get(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(project);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);