import type { Meta, StoryObj } from '@storybook/react-vite';
function Foundations() {
  const colors = [
    ['Brand orange-red', '#E94317'],
    ['Cream', '#F8F0DD'],
    ['Accessible red ink', '#B33217'],
    ['Oxblood', '#772622'],
    ['Warm olive', '#828849'],
  ];
  return (
    <div className="library-page">
      <p className="eyebrow">FOUNDATIONS</p>
      <h1>
        A warm welcome.
        <br />
        <em>A bold little personality.</em>
      </h1>
      <div className="token-swatches">
        {colors.map(([name, color]) => (
          <div key={color}>
            <span style={{ backgroundColor: color }} />
            <strong>{name}</strong>
            <p>{color}</p>
          </div>
        ))}
      </div>
      <section style={{ marginTop: 60 }}>
        <h2>
          Love, passed down.
          <br />
          <em>Noodles, passed around.</em>
        </h2>
        <p style={{ marginTop: 25 }}>
          DM Serif Display for expressive headings. DM Sans for an approachable, readable menu.
          Fonts are bundled locally.
        </p>
        <p style={{ marginTop: 15 }}>
          Brand red is used for large fields and illustration. Dark red and oxblood carry small type
          on cream. Fine rules, generous space, and rounded line icons tie the system together.
        </p>
      </section>
    </div>
  );
}
const meta = { title: 'Foundations/Color and type', component: Foundations } satisfies Meta<
  typeof Foundations
>;
export default meta;
export const BrandSystem: StoryObj<typeof meta> = {};
