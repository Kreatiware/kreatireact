import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../../../../packages/react/src/components/Input';
import { Textarea } from '../../../../packages/react/src/components/Textarea';
import { Select } from '../../../../packages/react/src/components/Select';
import { MultiSelect } from '../../../../packages/react/src/components/MultiSelect';
import { Calendar } from '../../../../packages/react/src/components/Calendar';
import { AutoComplete } from '../../../../packages/react/src/components/AutoComplete';
import { InputMask } from '../../../../packages/react/src/components/InputMask';
import { InputGroup } from '../../../../packages/react/src/components/InputGroup';

type Variant = 'floating' | 'stacked';
type State = 'normal' | 'error' | 'success' | 'disabled' | 'readOnly';

interface Args {
  variant: Variant;
  state: State;
}

const options = [
  { label: 'Uno', value: 1 },
  { label: 'Dos', value: 2 },
];

const stateProps = (state: State) => ({
  error: state === 'error' ? 'Campo inválido' : undefined,
  success: state === 'success' || undefined,
  disabled: state === 'disabled' || undefined,
  readOnly: state === 'readOnly' || undefined,
});

const rowStyle: React.CSSProperties = {
  display: 'flex',
  gap: 8,
  alignItems: 'flex-start',
  width: 720,
};

/** Fixed marker at the end of each row: if it moves on focus, there is a layout shift. */
const Marker = () => (
  <span
    aria-hidden="true"
    style={{
      flex: '0 0 auto',
      alignSelf: 'stretch',
      width: 4,
      background: 'var(--kreati-severity-danger)',
    }}
  />
);

const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section style={{ marginBottom: 24 }}>
    <h4 style={{ margin: '0 0 8px', fontFamily: 'var(--kreati-font-family)' }}>{title}</h4>
    <div style={rowStyle}>
      {children}
      <Marker />
    </div>
  </section>
);

const Cell = ({ children }: { children: React.ReactNode }) => (
  <div style={{ flex: '1 1 0', minWidth: 0 }}>{children}</div>
);

const three = (render: (i: number) => React.ReactNode) =>
  [1, 2, 3].map((i) => <Cell key={i}>{render(i)}</Cell>);

const meta = {
  title: 'Forms/Focus Layout Stability',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Rows of form controls side by side. Tab through the fields: neither the fields nor the red marker at the end of each row should move when focus enters or leaves a field. Use the controls to switch variant and state.',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['floating', 'stacked'] },
    state: {
      control: 'inline-radio',
      options: ['normal', 'error', 'success', 'disabled', 'readOnly'],
    },
  },
  args: { variant: 'floating', state: 'normal' },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllControls: Story = {
  render: ({ variant, state }) => {
    const p = stateProps(state);
    return (
      <div>
        <Row title="Input">
          {three((i) => <Input variant={variant} label={`Campo ${i}`} fullWidth {...p} />)}
        </Row>
        <Row title="Input con valor">
          {three((i) => (
            <Input variant={variant} label={`Campo ${i}`} defaultValue="valor" fullWidth {...p} />
          ))}
        </Row>
        <Row title="InputMask">
          {three((i) => (
            <InputMask mask="99/99/9999" variant={variant} label={`Fecha ${i}`} fullWidth {...p} />
          ))}
        </Row>
        <Row title="AutoComplete">
          {three((i) => (
            <AutoComplete
              variant={variant}
              label={`Buscar ${i}`}
              suggestions={[]}
              fullWidth
              {...p}
            />
          ))}
        </Row>
        <Row title="Textarea">
          {three((i) => <Textarea variant={variant} label={`Nota ${i}`} fullWidth {...p} />)}
        </Row>
        <Row title="Select">
          {three((i) => (
            <Select variant={variant} label={`Opción ${i}`} options={options} fullWidth {...p} />
          ))}
        </Row>
        <Row title="MultiSelect con chips">
          {three((i) => (
            <MultiSelect
              variant={variant}
              label={`Varias ${i}`}
              options={options}
              defaultValue={[1, 2]}
              chipDisplay
              fullWidth
              {...p}
            />
          ))}
        </Row>
        <Row title="Calendar">
          {three((i) => <Calendar variant={variant} label={`Día ${i}`} fullWidth {...p} />)}
        </Row>
        <Row title="InputGroup">
          {three((i) => (
            <InputGroup prefix="https://" suffix=".com" fullWidth {...p}>
              <Input
                variant={variant}
                label={`Web ${i}`}
                fullWidth
                {...p}
                error={p.error ? true : undefined}
              />
            </InputGroup>
          ))}
        </Row>
        <Row title="Mixto">
          <Cell>
            <Input variant={variant} label="Nombre" fullWidth {...p} />
          </Cell>
          <Cell>
            <Select variant={variant} label="Tipo" options={options} fullWidth {...p} />
          </Cell>
          <Cell>
            <Calendar variant={variant} label="Fecha" fullWidth {...p} />
          </Cell>
        </Row>
      </div>
    );
  },
};
