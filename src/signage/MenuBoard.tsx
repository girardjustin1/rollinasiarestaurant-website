import type { ReactNode } from 'react';
import { business } from '../data/business';
import { categories, menuItems, type CategoryId, type MenuItem } from '../data/menu';
import { translate } from '../i18n';
import './menu-board.css';

/**
 * In-store TV menu boards. Each screen is drawn for a 1920 × 1080 landscape TV and
 * sized in em, where 1em is a 192nd of the screen's width, so the same markup is
 * exact on the TV and scales down for previews.
 *
 * Dishes come from data/menu.ts. Prices are not confirmed yet, so a price only
 * appears when one is passed in; `priceSlots` shows where they will sit.
 */
export type BoardSet = 'two' | 'three';
export type BoardPrices = Partial<Record<string, string>>;
type Density = 'feature' | 'regular';

const zh = (text: string) => translate(text, 'zh-CN');
const category = (id: CategoryId) => categories.find((entry) => entry.id === id)!;
const dishes = (id: CategoryId) => menuItems.filter((item) => item.category === id);

function Dish({
  item,
  density,
  photo,
  prices,
  priceSlots,
}: {
  item: MenuItem;
  density: Density;
  photo: boolean;
  prices: BoardPrices;
  priceSlots: boolean;
}) {
  const price = prices[item.id];
  return (
    <li className={`tv-dish tv-dish--${density}${photo ? ' tv-dish--photo' : ''}`}>
      {photo && <img className="tv-dish-photo" src={`/images/${item.image}-small.webp`} alt="" />}
      <div className="tv-dish-text">
        <p className="tv-dish-name">
          {item.name}
          <span lang="zh-CN">{zh(item.name)}</span>
        </p>
        <p className="tv-dish-note">{item.description}</p>
      </div>
      {(price || priceSlots) && (
        <p className={`tv-dish-price${price ? '' : ' tv-dish-price--empty'}`}>{price ?? 'Price'}</p>
      )}
    </li>
  );
}

function Section({
  id,
  eyebrow,
  density = 'regular',
  photos = false,
  prices,
  priceSlots,
}: {
  id: CategoryId;
  eyebrow: string;
  density?: Density;
  photos?: boolean;
  prices: BoardPrices;
  priceSlots: boolean;
}) {
  const entry = category(id);
  return (
    <section className="tv-section" style={{ flexGrow: dishes(id).length + 1 }}>
      <p className="tv-eyebrow">{eyebrow}</p>
      <h2 className="tv-heading">
        {entry.shortName}
        <span lang="zh-CN">{zh(entry.name)}</span>
      </h2>
      <ul className="tv-dishes">
        {dishes(id).map((item) => (
          <Dish
            key={item.id}
            item={item}
            density={density}
            photo={photos}
            prices={prices}
            priceSlots={priceSlots}
          />
        ))}
      </ul>
    </section>
  );
}

function Photo({ image, caption }: { image: string; caption: string }) {
  return (
    <figure className="tv-photo">
      <img src={`/images/${image}.webp`} alt="" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function MascotPanel({ line, sub }: { line: ReactNode; sub: string }) {
  return (
    <aside className="tv-mascot">
      <img src="/illustrations/mascot-takeout.svg" alt="" />
      <p className="tv-mascot-line">{line}</p>
      <p className="tv-mascot-sub">{sub}</p>
    </aside>
  );
}

function Frame({ children, layout }: { children: ReactNode; layout: string }) {
  return (
    <div className="tv-screen">
      <header className="tv-top">
        <img src="/brand/logo-english-cream.svg" alt="Rollin’ Asia" />
        <p>
          Good food. Good mood.<span lang="zh-CN">{zh('GOOD FOOD. GOOD MOOD.')}</span>
        </p>
      </header>
      <main className={`tv-body tv-body--${layout}`}>{children}</main>
      <footer className="tv-foot">
        <p>Allergy or dietary question? Please ask our team.</p>
        <p>{business.address}</p>
      </footer>
    </div>
  );
}

export const boardScreens: Record<BoardSet, string[]> = {
  two: ['Noodles & rice bowls', 'Dumplings, crispy favorites & frozen packs'],
  three: ['Noodles', 'Dumplings & rice bowls', 'Crispy favorites & frozen packs'],
};

export function MenuBoardScreen({
  set,
  screen,
  prices = {},
  priceSlots = false,
}: {
  set: BoardSet;
  /** 1-based: the screen's place on the wall, left to right. */
  screen: number;
  prices?: BoardPrices;
  priceSlots?: boolean;
}) {
  const shared = { prices, priceSlots };
  if (set === 'two' && screen === 1)
    return (
      <Frame layout="split">
        <Photo image="campaign-20" caption="Good food. Better together." />
        <div className="tv-column">
          <Section id="noodles" eyebrow="The main event" density="feature" {...shared} />
          <Section id="rice-bowls" eyebrow="A little more comfort" {...shared} />
        </div>
      </Frame>
    );
  if (set === 'two')
    return (
      <Frame layout="thirds">
        <Section id="dumplings" eyebrow="Made for passing around" photos {...shared} />
        <Section id="crispy-favorites" eyebrow="The very crunchy part" photos {...shared} />
        <div className="tv-column">
          <Section id="frozen-packs" eyebrow="For later" photos {...shared} />
          <MascotPanel
            line={
              <>
                Bring a little <em>Joy home.</em>
              </>
            }
            sub="Takeout and frozen packs, ready when you are."
          />
        </div>
      </Frame>
    );
  if (screen === 1)
    return (
      <Frame layout="split">
        <Photo image="food-10" caption="Noodles at the heart." />
        <div className="tv-column tv-column--center">
          <Section id="noodles" eyebrow="The main event" density="feature" {...shared} />
          <p className="tv-pull">
            A good bowl <em>makes a good day.</em>
          </p>
        </div>
      </Frame>
    );
  if (screen === 2)
    return (
      <Frame layout="halves">
        <Section id="dumplings" eyebrow="Made for passing around" photos {...shared} />
        <div className="tv-column">
          <Section id="rice-bowls" eyebrow="Something warm" density="feature" {...shared} />
          <Photo image="food-09" caption="Lu rou fan with egg" />
        </div>
      </Frame>
    );
  return (
    <Frame layout="halves">
      <Section id="crispy-favorites" eyebrow="The very crunchy part" photos {...shared} />
      <div className="tv-column">
        <Section id="frozen-packs" eyebrow="For later" photos {...shared} />
        <MascotPanel
          line={
            <>
              Bring a little <em>Joy home.</em>
            </>
          }
          sub="Takeout and frozen packs, ready when you are."
        />
      </div>
    </Frame>
  );
}

/** One screen at any width: the box it sits in decides its size. */
export function MenuBoard(props: Parameters<typeof MenuBoardScreen>[0]) {
  return (
    <div className="tv-fit">
      <MenuBoardScreen {...props} />
    </div>
  );
}

/** The whole set as it hangs above the counter, for review. */
export function MenuBoardWall({
  set,
  prices,
  priceSlots,
}: {
  set: BoardSet;
  prices?: BoardPrices;
  priceSlots?: boolean;
}) {
  return (
    <div className="tv-wall" data-screens={boardScreens[set].length}>
      {boardScreens[set].map((label, index) => (
        <figure className="tv-wall-unit" key={label}>
          <div className="tv-bezel">
            <MenuBoard set={set} screen={index + 1} prices={prices} priceSlots={priceSlots} />
          </div>
          <figcaption>
            Screen {index + 1} · {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
