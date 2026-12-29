// One-screen introduction for first-time visitors. English in both interface languages (lang="en").
import { t } from '../i18n';

const LINKEDIN_URL = 'https://www.linkedin.com/in/nikolai-kartsov/';
// The tester guide is a separate static page published with the site (scripts/build-guide.mjs),
// outside the hash router, so it is a plain link.
const GUIDE_URL = '/guide';

export function AboutPage() {
  return (
    <article className="about" lang="en">
      <h1>{t('about.title')}</h1>

      <div className="about-columns">
        <div>
          <h2>{t('about.question.title')}</h2>
          <p>{t('about.question.text')}</p>
          <p>{t('about.question.note')}</p>

          <h2>{t('about.how.title')}</h2>
          <ol>
            <li>{t('about.how.1')}</li>
            <li>{t('about.how.2')}</li>
            <li>{t('about.how.3')}</li>
            <li>{t('about.how.4')}</li>
          </ol>
          <p>{t('about.how.note')}</p>
        </div>

        <div>
          <h2>{t('about.try.title')}</h2>
          <ol>
            <li>{t('about.try.1')}</li>
            <li>{t('about.try.2')}</li>
            <li>{t('about.try.3')}</li>
          </ol>

          <h2>{t('about.note.title')}</h2>
          <p>{t('about.note.text')}</p>
        </div>
      </div>

      <footer className="about-footer">
        <p>
          {t('about.author')} · <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">{LINKEDIN_URL}</a>
        </p>
        <p><a href={GUIDE_URL}>{t('about.guide')}</a></p>
      </footer>
    </article>
  );
}
