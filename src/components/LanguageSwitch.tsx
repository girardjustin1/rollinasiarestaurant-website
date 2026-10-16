import { useLocale } from '../i18n';

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLocale();
  return (
    <div className="language-switch" role="group" aria-label={t('Language')}>
      <button
        type="button"
        lang="en"
        aria-label={t('Switch to English')}
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        lang="zh-CN"
        aria-label={t('Switch to Simplified Chinese')}
        aria-pressed={language === 'zh-CN'}
        onClick={() => setLanguage('zh-CN')}
      >
        简体中文
      </button>
    </div>
  );
}
