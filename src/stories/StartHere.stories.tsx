import type { Meta, StoryObj } from '@storybook/react-vite';
function StartHere() {
  return (
    <div className="library-page">
      <p className="eyebrow">ROLLIN’ ASIA · DESIGN KITCHEN</p>
      <h1>
        Let’s make
        <br />
        <em>something good.</em>
      </h1>
      <p>
        This is the local component workshop for Rollin’ Asia. The menu is now the homepage. Explore
        Pages → Catering for two new directions: a spacious editorial layout and a bolder
        celebration layout. Our Story remains part of the website. Every page uses the same fonts,
        logos, components, and local image library.
      </p>
      <div className="noodle-grid">
        <section>
          <h2 style={{ fontSize: 36 }}>On the menu</h2>
          <p style={{ marginTop: 20 }}>
            11 listed dishes across five categories. Search, category navigation, image previews,
            the mobile navigation, and the hours card are interactive.
          </p>
          <p style={{ marginTop: 15 }}>
            The “With noodle concepts” story includes five additional ideas in an explicitly labeled
            exploration. They are excluded from the customer menu.
          </p>
        </section>
        <section>
          <h2 style={{ fontSize: 36 }}>Before launch</h2>
          <p style={{ marginTop: 20 }}>
            Confirm final descriptions, Shaanxi dish name, recipes and allergen details, prices,
            business contact information, hours, and partner listing URLs.
          </p>
          <p style={{ marginTop: 15 }}>
            The website is display only. Ordering and payments belong to DoorDash and Uber Eats. All
            food imagery is illustrative concept imagery from our brand exploration.
          </p>
          <p style={{ marginTop: 15 }}>
            Catering includes the restaurant-supplied menu, prices, portion labels, email and phone,
            and a three-day advance notice. Noodle tray sizes, noodle pricing, guest yields, and
            fulfillment arrangements are discussed by inquiry. Follow Us links to
            @rolling_asia_woburn.
          </p>
        </section>
      </div>
      <p style={{ marginTop: 35 }}>
        Use the viewport toolbar or the dedicated mobile stories to review widths from 320px through
        desktop. Accessibility checks are available in the addon panel.
      </p>
      <a className="button" href="/?path=/story/pages-menu--desktop">
        Open the menu stories →
      </a>
    </div>
  );
}
const meta = { title: 'Start here/Welcome', component: StartHere } satisfies Meta<typeof StartHere>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Welcome: Story = {};
