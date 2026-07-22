# Workflow Frontend

## Overview

This project is a React-based visual workflow builder designed for creating and arranging multi-step pipelines. It provides a drag-and-drop interface where users can add different node types, connect them into a flow, and structure a workflow visually.

The UI is inspired by a pipeline/studio experience and is intended to help users design logic flows for AI or data-driven processing tasks.

## Purpose

The main purpose of this frontend is to:

- provide a clean visual canvas for building workflows
- allow users to drag nodes from a toolbar into the workspace
- connect nodes to form a sequential or branching pipeline
- support a draft workspace experience for workflow design

## Tech Stack

- React
- React Flow for interactive node-based diagrams
- Zustand for lightweight state management
- Create React App for project scaffolding
- CSS for layout and styling

## Project Structure

```text
frontend/
├── public/
│   ├── index.html
│   ├── manifest.json
│   ├── robots.txt
├── src/
│   ├── App.js
│   ├── draggableNode.js
│   ├── index.css
│   ├── index.js
│   ├── store.js
│   ├── submit.js
│   ├── toolbar.js
│   ├── ui.js
│   └── nodes/
│       ├── baseNode.js
│       ├── inputNode.js
│       ├── llmNode.js
│       ├── outputNode.js
│       ├── textNode.js
│       └── workflowNodes.js
├── package.json
└── README.md
```

## Main Components

- App.js: main application layout and page structure
- toolbar.js: node library panel for selecting workflow components
- ui.js: main React Flow canvas and drag-and-drop logic
- store.js: centralized workflow state and node/edge updates
- nodes/: contains the custom node implementations used in the visual editor

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the app locally

```bash
npm start
```

The app will be available at http://localhost:3000.

### Build for production

```bash
npm run build
```

## Notes

This project is a frontend-only workflow editor and currently focuses on the visual design experience for building pipelines.
