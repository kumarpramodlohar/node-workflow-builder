import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Output"
    subtitle="Pipeline destination"
    accent="emerald"
    fields={[
      { name: 'outputName', label: 'Name', defaultValue: id.replace('customOutput-', 'output_') },
      { name: 'outputType', label: 'Type', type: 'select', options: ['Text', 'Image', 'File'], defaultValue: 'Text' },
    ]}
    inputs={[{ id: `${id}-value`, type: 'target', label: 'Value' }]}
  />
);
