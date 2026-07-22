import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="LLM"
    subtitle="AI generation"
    accent="rose"
    fields={[{ name: 'model', label: 'Model', type: 'select', options: ['GPT-4o mini', 'GPT-4.1', 'Claude Sonnet'], defaultValue: 'GPT-4o mini' }]}
    inputs={[
      { id: `${id}-system`, type: 'target', label: 'System' },
      { id: `${id}-prompt`, type: 'target', label: 'Prompt' },
    ]}
    outputs={[{ id: `${id}-response`, type: 'source', label: 'Response' }]}
  />
);
