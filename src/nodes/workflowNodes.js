import { BaseNode } from './baseNode';

const createConfiguredNode = (config) => ({ id, data }) => {
  const inputs = (config.inputs || []).map((handle) => ({
    ...handle,
    id: `${id}-${handle.key}`,
    type: 'target',
  }));
  const outputs = (config.outputs || []).map((handle) => ({
    ...handle,
    id: `${id}-${handle.key}`,
    type: 'source',
  }));

  return <BaseNode id={id} data={data} {...config} inputs={inputs} outputs={outputs} />;
};

export const ApiNode = createConfiguredNode({
  title: 'API Request', subtitle: 'Integration', accent: 'blue',
  fields: [
    { name: 'method', label: 'Method', type: 'select', options: ['GET', 'POST', 'PUT'], defaultValue: 'GET' },
    { name: 'url', label: 'Endpoint', placeholder: 'https://api.example.com' },
  ],
  inputs: [{ key: 'payload', label: 'Payload' }],
  outputs: [{ key: 'response', label: 'Response' }],
});

export const TransformNode = createConfiguredNode({
  title: 'Transform', subtitle: 'Data shaping', accent: 'amber',
  fields: [{ name: 'operation', label: 'Operation', type: 'select', options: ['Map fields', 'Format date', 'Normalize text'], defaultValue: 'Map fields' }],
  inputs: [{ key: 'data', label: 'Data' }],
  outputs: [{ key: 'result', label: 'Result' }],
});

export const FilterNode = createConfiguredNode({
  title: 'Filter', subtitle: 'Decision', accent: 'rose',
  fields: [{ name: 'condition', label: 'Condition', placeholder: 'status equals active' }],
  inputs: [{ key: 'data', label: 'Data' }],
  outputs: [{ key: 'matches', label: 'Matches' }, { key: 'skipped', label: 'Skipped' }],
});

export const DatabaseNode = createConfiguredNode({
  title: 'Database', subtitle: 'Storage', accent: 'emerald',
  fields: [{ name: 'query', label: 'Query', placeholder: 'SELECT * FROM users' }],
  inputs: [{ key: 'parameters', label: 'Parameters' }],
  outputs: [{ key: 'records', label: 'Records' }],
});

export const MergeNode = createConfiguredNode({
  title: 'Merge', subtitle: 'Combine streams', accent: 'cyan',
  fields: [{ name: 'strategy', label: 'Strategy', type: 'select', options: ['Combine', 'Prefer left', 'Prefer right'], defaultValue: 'Combine' }],
  inputs: [{ key: 'left', label: 'Left' }, { key: 'right', label: 'Right' }],
  outputs: [{ key: 'merged', label: 'Merged' }],
});
