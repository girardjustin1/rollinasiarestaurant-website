import { useLocale } from '../i18n';

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLocale();
  const toChinese = language === 'en';
  return (
    <div className="language-switch" role="group" aria-label={t('Language')}>
      <button
        className="language-toggle"
        type="button"
        onClick={() => setLanguage(toChinese ? 'zh-CN' : 'en')}
      >
        {/* The spoken name starts with the visible label, so voice control can find it. */}
        <span lang={toChinese ? 'zh-CN' : 'en'}>{toChinese ? '简体中文' : 'EN'}</span>{' '}
        <span className="sr-only">
          {t(toChinese ? 'Switch to Simplified Chinese' : 'Switch to English')}
        </span>
      </button>
    </div>
  );
}
