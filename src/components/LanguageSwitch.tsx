import { useLocale } from '../i18n';

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLocale();
  const toChinese = language === 'en';
  return (
    <div className="language-switch" role="group" aria-label={t('Language')}>
      <button
        className="language-toggle"
        type="button"
        aria-label={t(toChinese ? 'Switch to Simplified Chinese' : 'Switch to English')}
        onClick={() => setLanguage(toChinese ? 'zh-CN' : 'en')}
      >
        <span lang={toChinese ? 'zh-CN' : 'en'}>{toChinese ? '简体中文' : 'EN'}</span>
      </button>
    </div>
  );
}
