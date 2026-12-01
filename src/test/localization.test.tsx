import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { languageStorageKey, setLanguage, translate } from '../i18n';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { SiteHeader } from '../components/SiteHeader';
import { OpeningAnnouncement } from '../components/OpeningAnnouncement';
import { MenuPage } from '../pages/MenuPage';
import { CateringPage } from '../pages/CateringPage';
import { OurStoryPage } from '../pages/OurStoryPage';
import { categories, menuItems, noodleConcepts } from '../data/menu';
import { cateringGroups } from '../data/catering';

// Node's optional Web Storage global is not the browser storage used by this jsdom suite.
beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  act(() => setLanguage('en'));
  vi.unstubAllGlobals();
});

describe('English and Simplified Chinese', () => {
  it('switches shared navigation, sets the document language, and remembers the selection', async () => {
    const user = userEvent.setup();
    render(<SiteHeader page="story" motion="off" />);
    const initialLanguage = screen.getByRole('group', { name: 'Language' });
    expect(within(initialLanguage).getAllByRole('button')).toHaveLength(1);
    expect(initialLanguage).toHaveTextContent('简体中文');
    expect(within(initialLanguage).queryByText('EN')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '简体中文 Switch to Simplified Chinese' }));
    expect(document.documentElement.lang).toBe('zh-CN');
    expect(window.localStorage.getItem(languageStorageKey)).toBe('zh-CN');
    const languages = screen.getByRole('group', { name: '语言' });
    expect(within(languages).getAllByRole('button')).toHaveLength(1);
    expect(within(languages).getByRole('button', { name: 'EN 切换为英文' })).toHaveTextContent(
      'EN',
    );
    expect(within(languages).queryByText('简体中文')).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: '主导航' })).toHaveTextContent('菜单聚餐服务');
    expect(screen.getByRole('navigation', { name: '更多导航' })).toHaveTextContent('我们的故事');
    expect(screen.getByRole('link', { name: '我们的故事' })).toHaveAttribute('href', '/our-story');
    await user.click(screen.getByRole('button', { name: 'EN 切换为英文' }));
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toHaveTextContent(
      'The menu',
    );
  });

  it('searches in both languages and preserves the query when the visitor switches', async () => {
    const user = userEvent.setup();
    render(<MenuPage />);
    const search = screen.getByRole('searchbox', { name: 'Search the menu' });
    await user.type(search, '饺子');
    expect(screen.getByRole('heading', { name: 'Pork dumplings' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Shaanxi mixed noodles' }),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '简体中文 Switch to Simplified Chinese' }));
    expect(screen.getByRole('searchbox', { name: '搜索菜单' })).toHaveValue('饺子');
    expect(screen.getByRole('heading', { name: '猪肉饺子' })).toBeInTheDocument();
    expect(screen.getByText('找到5道与“饺子”相关的菜品')).toBeInTheDocument();
    await user.clear(search);
    await user.type(search, 'chicken');
    expect(screen.getByRole('heading', { name: '日式炸鸡排' })).toBeInTheDocument();
    expect(screen.getByText('金黄酥脆的裹粉鸡排，咔嚓一口的暖心滋味。')).toBeInTheDocument();
  });

  it('translates the open signup and feedback without losing an email draft', async () => {
    // The countdown only shows before the November 3, 2026 opening.
    vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-10-16T12:00:00-04:00'));
    const user = userEvent.setup();
    render(
      <>
        <LanguageSwitch />
        <OpeningAnnouncement preview />
      </>,
    );
    const dialog = await screen.findByRole('dialog');
    const email = within(dialog).getByRole('textbox', { name: 'Email address' });
    await user.type(email, 'reader@example.com');
    act(() => setLanguage('zh-CN'));
    expect(screen.getByRole('dialog', { name: '美好的事，正在发生。' })).toBe(dialog);
    expect(within(dialog).getByRole('textbox', { name: '电子邮箱' })).toHaveValue(
      'reader@example.com',
    );
    await user.click(within(dialog).getByRole('button', { name: '订阅' }));
    expect(within(dialog).getByRole('status')).toHaveTextContent(
      '仅为预览，您的邮箱尚未发送或保存。',
    );
    await user.clear(email);
    await user.click(within(dialog).getByRole('button', { name: '订阅' }));
    expect(within(dialog).getByRole('alert')).toHaveTextContent('请输入有效的电子邮箱地址。');
    expect(screen.getByRole('timer')).toHaveAccessibleName(/距离全面开业还有.*美国东部时间/);
  });

  it('translates catering portions and contact instructions while retaining exact USD prices', async () => {
    act(() => setLanguage('zh-CN'));
    render(<CateringPage motion="off" />);
    expect(screen.getByRole('heading', { name: '烤香茅鸡' })).toBeInTheDocument();
    const dish = screen.getByRole('heading', { name: '烤香茅鸡' }).closest('article')!;
    expect(within(dish).getByText('半盘')).toBeInTheDocument();
    expect(within(dish).getByText('$85')).toBeInTheDocument();
    expect(within(dish).getByText('整盘')).toBeInTheDocument();
    expect(within(dish).getByText('$160')).toBeInTheDocument();
    expect(screen.getByText('所有价格均以美元计。食品及包装图片仅供示意。')).toBeInTheDocument();
    fireEvent.click(screen.getByText('如何开始安排聚餐？'));
    expect(screen.getByText(/请发送邮件至catering@rollinasiarestaurant.com/)).toHaveTextContent(
      '聚餐订单请至少提前3天提交。',
    );
    expect(screen.getByRole('link', { name: /聊聊聚餐服务/ })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:catering@rollinasiarestaurant.com'),
    );
  });

  it('translates the family story and keeps the original family names and portrait', () => {
    act(() => setLanguage('zh-CN'));
    render(<OurStoryPage motion="off" />);
    expect(screen.getByText(/丈夫 Marcus 和儿子 Leo 共享生活/)).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Joy、丈夫 Marcus 和儿子 Leo 在家中一起用餐' }),
    ).toHaveAttribute('src', '/images/joy-marcus-leo.webp');
    expect(screen.getByText('从我们一家，到你的餐桌。')).toBeInTheDocument();
  });

  it('syncs changes from another tab and still switches when storage is unavailable', async () => {
    const user = userEvent.setup();
    render(<LanguageSwitch />);
    window.localStorage.setItem(languageStorageKey, 'zh-CN');
    act(() => window.dispatchEvent(new StorageEvent('storage', { key: languageStorageKey })));
    const languages = screen.getByRole('group', { name: '语言' });
    expect(within(languages).getAllByRole('button')).toHaveLength(1);
    expect(within(languages).getByRole('button', { name: 'EN 切换为英文' })).toHaveTextContent(
      'EN',
    );
    expect(within(languages).queryByText('简体中文')).not.toBeInTheDocument();
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('Storage disabled');
    });
    await user.click(screen.getByRole('button', { name: 'EN 切换为英文' }));
    expect(document.documentElement.lang).toBe('en');
  });

  it('covers menu and catering data, keeps interpolation values intact, and distinguishes hours contexts', () => {
    const copy = [
      ...categories.flatMap((category) => [category.name, category.intro]),
      ...[...menuItems, ...noodleConcepts].flatMap((item) => [
        item.name,
        item.description,
        item.note,
        item.heatIdea?.reaction,
      ]),
      ...cateringGroups.flatMap((group) => [
        group.name,
        group.intro,
        ...group.dishes.flatMap((dish) => [
          dish.name,
          dish.description,
          ...dish.portions.map((portion) => portion.label),
        ]),
      ]),
    ].filter((value): value is string => Boolean(value));
    for (const english of copy) expect(translate(english, 'zh-CN'), english).not.toBe(english);
    expect(translate('HOURS', 'zh-CN')).toBe('营业时间');
    expect(translate('Hours', 'zh-CN')).toBe('小时');
    expect(translate('View {name} image', 'zh-CN', { name: '陕西拌面' })).toBe('查看陕西拌面图片');
    expect(translate('$175', 'zh-CN')).toBe('$175');
  });
});
