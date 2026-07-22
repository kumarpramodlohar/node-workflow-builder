import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => (
  <BaseNode
    id={id}
    data={data}
    title="Input"
    subtitle="Pipeline source"
    accent="violet"
    fields={[
      { name: 'inputName', label: 'Name', defaultValue: id.replace('customInput-', 'input_') },
      { name: 'inputType', label: 'Type', type: 'select', options: ['Text', 'File'], defaultValue: 'Text' },
    ]}
    outputs={[{ id: `${id}-value`, type: 'source', label: 'Value' }]}
  />
);
