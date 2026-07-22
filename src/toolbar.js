// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <aside className="pipeline-toolbar">
            <div className="toolbar-heading">
                <p>Node library</p>
                <h2>Build your flow</h2>
                <span>Drag nodes onto the canvas to compose a pipeline.</span>
            </div>
            <div className="toolbar-group">
                <p>Core nodes</p>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
            </div>
            <div className="toolbar-group">
                <p>Building blocks</p>
                <DraggableNode type='api' label='API Request' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='database' label='Database' />
                <DraggableNode type='merge' label='Merge' />
            </div>
        </aside>
    );
};
