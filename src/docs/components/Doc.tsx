/**
 * Building blocks for Storybook's written pages (Start here, Foundations, Brand,
 * Menus & signage, Packaging, Marketing). One vocabulary, so every page reads the
 * same way: a header that says what the page is, cards that lead somewhere,
 * callouts, status tags, tables and galleries. Styled from the site's own tokens:
 * cream paper, red ink, hard edges, fine rules.
 *
 * Every root carries `sb-unstyled`, which tells Storybook's docs stylesheet to
 * leave the contents alone.
 */
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { addons } from 'storybook/preview-api';
import { collection, iconUrl, libraryUrl, type LibraryItem } from '../library';
import './doc.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/* ------------------------------------------------------------------ Links --- */

const inStorybook = (href: string) => href.startsWith('./?path=') || href.startsWith('?path=');

// Storybook swaps pages in place through its manager. The plain href stays as the
// fallback for new-tab clicks.
const navigate = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return;
  try {
    addons.getChannel().emit('navigateUrl', href.replace(/^\.\//, ''));
    event.preventDefault();
  } catch {
    // Opened outside Storybook's frame: let the link work normally.
  }
};

const linkProps = (href: string) =>
  inStorybook(href)
    ? { href, target: '_top', onClick: navigate(href) }
    : href.startsWith('#')
      ? { href, target: '_self' }
      : { href, target: '_blank', rel: 'noreferrer' };

/** → stays in Storybook, ↗ opens the website or a file in a new tab. */
const Arrow = ({ href }: { href: string }) => (
  <span aria-hidden="true" className="ra-arrow">
    {inStorybook(href) || href.startsWith('#') ? '→' : '↗'}
  </span>
);

export function Cta({
  href,
  kind = 'link',
  children,
}: {
  href: string;
  kind?: 'primary' | 'secondary' | 'link';
  children: ReactNode;
}) {
  return (
    <a {...linkProps(href)} className={cx('sb-unstyled', 'ra-cta', `ra-cta--${kind}`)}>
      {children}
      {!inStorybook(href) && !href.startsWith('#') && (
        <span className="ra-sr-only"> (opens in a new tab)</span>
      )}
      <Arrow href={href} />
    </a>
  );
}

export const CtaRow = ({ children }: { children: ReactNode }) => (
  <div className="sb-unstyled ra-cta-row">{children}</div>
);

/** A link to another Storybook page, for use inside running text. */
export const To = ({ href, children }: { href: string; children: ReactNode }) => (
  <a {...linkProps(href)} className="ra-inline-link">
    {children}
  </a>
);

/* ----------------------------------------------------------------- Basics --- */

export const Page = ({ children }: { children: ReactNode }) => (
  <div className="ra-doc">{children}</div>
);

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <div className="ra-eyebrow">{children}</div>
);

/** A div, not a p: MDX wraps multi-line children in its own paragraph. */
export const Lead = ({ children }: { children: ReactNode }) => (
  <div className="sb-unstyled ra-lead">{children}</div>
);

export const Chip = ({ children }: { children: ReactNode }) => (
  <span className="sb-unstyled ra-chip">{children}</span>
);

export type Status = 'done' | 'now' | 'next' | 'open' | 'owner' | 'draft' | 'hold';

const STATUS_LABEL: Record<Status, string> = {
  done: 'Done',
  now: 'In progress',
  next: 'Next',
  open: 'Open',
  owner: 'Waiting on the restaurant',
  draft: 'Concept',
  hold: 'On hold',
};

/** Where something stands. Always a word, never color alone. */
export const StatusTag = ({ status, children }: { status: Status; children?: ReactNode }) => (
  <span className={cx('sb-unstyled', 'ra-status', `ra-status--${status}`)}>
    {children ?? STATUS_LABEL[status]}
  </span>
);

/* ---------------------------------------------------------------- Headers --- */

type HeaderProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  chips?: ReactNode[];
  actions?: ReactNode;
};

/** The opening of every page: what the page is, a few facts, where to go. */
export function PageHeader({ eyebrow, title, lead, chips = [], actions }: HeaderProps) {
  return (
    <header className="sb-unstyled ra-header">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="ra-header-title">{title}</h1>
      {lead && <div className="ra-header-lead">{lead}</div>}
      {chips.length > 0 && (
        <div className="ra-chip-row">
          {chips.map((chip, index) => (
            <Chip key={index}>{chip}</Chip>
          ))}
        </div>
      )}
      {actions && <div className="ra-header-actions">{actions}</div>}
    </header>
  );
}

/** The front door (Start here → Overview only): the header on red, beside a photo and the mascot. */
export function Hero({
  eyebrow,
  title,
  lead,
  chips = [],
  actions,
  image,
  imageAlt,
  mascot,
}: HeaderProps & { image: string; imageAlt: string; mascot?: string }) {
  return (
    <header className="sb-unstyled ra-hero">
      <div className="ra-hero-text">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="ra-hero-title">{title}</h1>
        {lead && <div className="ra-header-lead">{lead}</div>}
        {chips.length > 0 && (
          <div className="ra-chip-row">
            {chips.map((chip, index) => (
              <Chip key={index}>{chip}</Chip>
            ))}
          </div>
        )}
        {actions && <div className="ra-header-actions">{actions}</div>}
      </div>
      <div className="ra-hero-art">
        <img className="ra-hero-photo" src={image} alt={imageAlt} />
        {mascot && <img className="ra-hero-mascot" src={mascot} alt="" />}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ Cards --- */

export const CardGrid = ({ children, min = 260 }: { children: ReactNode; min?: number }) => (
  <div
    className="sb-unstyled ra-grid"
    style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` }}
  >
    {children}
  </div>
);

export type CardProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  href?: string;
  cta?: string;
  links?: [label: string, href: string][];
  tone?: 'paper' | 'white' | 'red' | 'outline';
  status?: Status;
  statusLabel?: string;
  image?: string;
  imageAlt?: string;
  imageRatio?: string;
  imageFit?: 'cover' | 'contain';
};

/** A card: a small label, a title, a sentence or two, and where to go next. */
export function Card({
  eyebrow,
  title,
  children,
  href,
  cta,
  links = [],
  tone = 'white',
  status,
  statusLabel,
  image,
  imageAlt = '',
  imageRatio = '16 / 10',
  imageFit = 'cover',
}: CardProps) {
  return (
    <article className={cx('ra-card', `ra-card--${tone}`)}>
      {image && (
        <img
          className="ra-card-image"
          src={image}
          alt={imageAlt}
          loading="lazy"
          style={{ aspectRatio: imageRatio, objectFit: imageFit }}
        />
      )}
      {(eyebrow || status) && (
        <div className="ra-card-top">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {status && <StatusTag status={status}>{statusLabel}</StatusTag>}
        </div>
      )}
      <h3 className="ra-card-title">{title}</h3>
      {children && <div className="ra-card-body">{children}</div>}
      {(href || links.length > 0) && (
        <div className="ra-card-links">
          {href && <Cta href={href}>{cta ?? 'Open'}</Cta>}
          {links.map(([label, to]) => (
            <Cta key={label} href={to}>
              {label}
            </Cta>
          ))}
        </div>
      )}
    </article>
  );
}

/* --------------------------------------------------------------- Callouts --- */

/**
 *   note     context worth knowing
 *   owner    something the restaurant has to decide or send
 *   caution  a limit or a risk
 */
export function Callout({
  tone = 'note',
  title,
  children,
}: {
  tone?: 'note' | 'owner' | 'caution';
  title?: string;
  children: ReactNode;
}) {
  const label = { note: 'Note', owner: 'Still open', caution: 'Careful' }[tone];
  return (
    <aside className={cx('sb-unstyled', 'ra-callout', `ra-callout--${tone}`)}>
      <div className="ra-callout-label">{title ?? label}</div>
      <div className="ra-callout-body">{children}</div>
    </aside>
  );
}

/* ----------------------------------------------------------------- Tables --- */

/** A table from plain data. The first column is the row's label. */
export function Table({
  head,
  rows,
  caption,
  compact,
}: {
  head: string[];
  rows: ReactNode[][];
  caption?: string;
  compact?: boolean;
}) {
  return (
    <figure className={cx('sb-unstyled', 'ra-table-wrap', compact && 'ra-table-wrap--compact')}>
      <div className="ra-table-scroll" tabIndex={0} role="group" aria-label={caption ?? 'Table'}>
        <table className="ra-table">
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th key={cellIndex} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={cellIndex}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="ra-table-caption">{caption}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ Facts --- */

/** A row of headline numbers. Only for figures the files support. */
export const Facts = ({ items }: { items: [value: ReactNode, label: string][] }) => (
  <dl className="sb-unstyled ra-facts">
    {items.map(([value, label]) => (
      <div key={label} className="ra-fact">
        <dd>{value}</dd>
        <dt>{label}</dt>
      </div>
    ))}
  </dl>
);

/* ------------------------------------------------------- Steps and rounds --- */

export type Milestone = {
  date: string;
  title: string;
  body: ReactNode;
  status: Status;
  statusLabel?: string;
  links?: [label: string, href: string][];
};

/** The rounds so far and what comes next, oldest first. */
export const Timeline = ({ items }: { items: Milestone[] }) => (
  <ol className="sb-unstyled ra-timeline">
    {items.map((item) => (
      <li key={item.title} className="ra-milestone">
        <div className="ra-milestone-date">{item.date}</div>
        <div className="ra-milestone-main">
          <div className="ra-milestone-head">
            <h3 className="ra-milestone-title">{item.title}</h3>
            <StatusTag status={item.status}>{item.statusLabel}</StatusTag>
          </div>
          <div className="ra-milestone-body">{item.body}</div>
          {item.links && (
            <div className="ra-card-links">
              {item.links.map(([label, href]) => (
                <Cta key={label} href={href}>
                  {label}
                </Cta>
              ))}
            </div>
          )}
        </div>
      </li>
    ))}
  </ol>
);

/* ------------------------------------------------------------- Do / Don't --- */

export function DoDont({
  rule,
  doSample,
  doNote,
  dontSample,
  dontNote,
}: {
  rule?: string;
  doSample: ReactNode;
  doNote: ReactNode;
  dontSample: ReactNode;
  dontNote: ReactNode;
}) {
  return (
    <div className="sb-unstyled ra-do-dont">
      {rule && <h3 className="ra-do-dont-rule">{rule}</h3>}
      <div className="ra-do-dont-pair">
        <div className="ra-side ra-side--do">
          <div className="ra-side-label">
            <span aria-hidden="true">✓</span> Do
          </div>
          <div className="ra-side-sample">{doSample}</div>
          <div className="ra-side-note">{doNote}</div>
        </div>
        <div className="ra-side ra-side--dont">
          <div className="ra-side-label">
            <span aria-hidden="true">✕</span> Don’t
          </div>
          <div className="ra-side-sample">{dontSample}</div>
          <div className="ra-side-note">{dontNote}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- Style samples --- */

/** A color: the swatch, its name, its one job, and how it reads on cream. */
export const Swatch = ({
  name,
  hex,
  token,
  role,
  light,
}: {
  name: string;
  hex: string;
  token?: string;
  role: string;
  light?: boolean;
}) => (
  <div className="ra-swatch">
    <span
      className={cx('ra-swatch-chip', light && 'ra-swatch-chip--light')}
      style={{ background: hex }}
    />
    <div>
      <div className="ra-swatch-name">
        {name} <span className="ra-swatch-hex">{hex}</span>
      </div>
      <div className="ra-swatch-role">{role}</div>
      {token && <code className="ra-swatch-token">{token}</code>}
    </div>
  </div>
);

export const SwatchGrid = ({ children }: { children: ReactNode }) => (
  <div className="sb-unstyled ra-swatch-grid">{children}</div>
);

/** A framed live sample with a caption underneath. */
export const Sample = ({
  children,
  caption,
  tone = 'cream',
  center,
  live,
  style,
}: {
  children: ReactNode;
  caption?: ReactNode;
  tone?: 'cream' | 'white' | 'red' | 'oxblood' | 'check';
  center?: boolean;
  /** The sample is a real website component: keep the page's text styles off it. */
  live?: boolean;
  style?: CSSProperties;
}) => (
  <figure className="sb-unstyled ra-sample">
    <div
      className={cx(
        'ra-sample-stage',
        `ra-sample-stage--${tone}`,
        center && 'ra-sample-stage--center',
        live && 'ra-live',
      )}
      style={style}
    >
      {children}
    </div>
    {caption && <figcaption className="ra-sample-caption">{caption}</figcaption>}
  </figure>
);

/** Bullet points with a bold lead-in each. */
export const Points = ({ items }: { items: [lead: string, rest: ReactNode][] }) => (
  <ul className="sb-unstyled ra-points">
    {items.map(([lead, rest]) => (
      <li key={lead}>
        <b>{lead}</b> {rest}
      </li>
    ))}
  </ul>
);

/* ---------------------------------------------------------------- Gallery --- */

/**
 * Every image of one brand-library collection, as tiles that open the web-sized
 * file. `groups` keeps only some of the collection's groups; `generated` adds the
 * tag that says an image is a generated mockup, not a photograph of the real thing.
 */
export function Gallery({
  id,
  groups,
  only,
  min = 220,
  ratio,
  fit = 'cover',
  generated = true,
  surface = 'paper',
}: {
  id: string;
  groups?: string[];
  only?: string[];
  min?: number;
  ratio?: string;
  fit?: 'cover' | 'contain';
  generated?: boolean;
  surface?: 'paper' | 'white' | 'check';
}) {
  const items = collection(id).items.filter(
    (item) =>
      (!groups || (item.group && groups.includes(item.group))) &&
      (!only || only.includes(item.name)),
  );
  return (
    <div
      className="sb-unstyled ra-gallery"
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` }}
    >
      {items.map((item) => (
        <GalleryTile
          key={item.name}
          id={id}
          item={item}
          ratio={ratio}
          fit={fit}
          generated={generated}
          surface={surface}
        />
      ))}
    </div>
  );
}

function GalleryTile({
  id,
  item,
  ratio,
  fit,
  generated,
  surface,
}: {
  id: string;
  item: LibraryItem;
  ratio?: string;
  fit: 'cover' | 'contain';
  generated: boolean;
  surface: 'paper' | 'white' | 'check';
}) {
  const natural = item.width && item.height ? `${item.width} / ${item.height}` : '4 / 3';
  return (
    <figure className="ra-tile">
      <a
        className={cx('ra-tile-frame', `ra-tile-frame--${surface}`)}
        href={libraryUrl(id, item.name)}
        target="_blank"
        rel="noreferrer"
      >
        <img
          src={libraryUrl(id, item.name, 'thumb')}
          alt={item.title}
          loading="lazy"
          style={{ aspectRatio: ratio ?? natural, objectFit: fit }}
        />
        <span className="ra-sr-only"> (opens the full image in a new tab)</span>
      </a>
      <figcaption className="ra-tile-caption">
        <span className="ra-tile-top">
          <span className="ra-tile-title">{item.title}</span>
          {item.concept ? (
            <StatusTag status="draft">Not on the menu</StatusTag>
          ) : (
            generated && <StatusTag status="draft">Generated</StatusTag>
          )}
        </span>
        {item.note && <span className="ra-tile-note">{item.note}</span>}
        {item.detail && <span className="ra-tile-detail">{item.detail}</span>}
        <code className="ra-tile-file">
          brand-library/{id}/{item.name}.webp
        </code>
      </figcaption>
    </figure>
  );
}

/** The rounded icon set, grouped, on a surface that shows their single color. */
export function IconSet({ groups }: { groups?: string[] }) {
  const icons = collection('icons').items.filter(
    (item) => !groups || (item.group && groups.includes(item.group)),
  );
  return (
    <div className="sb-unstyled ra-icon-set">
      {icons.map((icon) => (
        <a
          key={icon.name}
          className="ra-icon"
          href={iconUrl(icon.name)}
          target="_blank"
          rel="noreferrer"
        >
          <img src={iconUrl(icon.name)} alt="" loading="lazy" />
          <span className="ra-icon-name">{icon.title}</span>
          <span className="ra-icon-group">{icon.group}</span>
        </a>
      ))}
    </div>
  );
}
