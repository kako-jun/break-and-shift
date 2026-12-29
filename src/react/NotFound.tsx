import { useEffect, useState } from 'react';
import { chapters } from '../data/chapters';

const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
const link = (path: string) => `${base}${path}`;

type Lang = 'ja' | 'en';

const copy: Record<
  Lang,
  {
    subtitle: string;
    monologues: string[];
    signature: string;
    backToTop: string;
    chapterListHeading: string;
    chapterListLead: string;
  }
> = {
  ja: {
    subtitle: 'ページが見つかりません',
    monologues: [
      '「ここは確率の彼方……章の境界の、さらに外側だ。」',
      '「私の名は境界ユウ。だが、この場所は私の調査記録のどこにも載っていない。」',
      '「存在しない章に辿り着く確率は0%のはずだった。だが、君はここにいる。」',
    ],
    signature: '— 境界ユウの調査記録・番外',
    backToTop: '序章（トップ）に戻る',
    chapterListHeading: '章一覧',
    chapterListLead: '実在する章は、こちらから辿れる。',
  },
  en: {
    subtitle: 'Page Not Found',
    monologues: [
      '“This is beyond probability… outside even the boundary of the chapters.”',
      '“My name is Boundary Yū. But this place appears in none of my records.”',
      '“The chance of reaching a chapter that does not exist should have been 0%. And yet, here you are.”',
    ],
    signature: '— From the records of Boundary Yū, an unfiled page',
    backToTop: 'Back to the Prologue (Top)',
    chapterListHeading: 'Chapter List',
    chapterListLead: 'The chapters that do exist can be reached from here.',
  },
};

export default function NotFound() {
  const [lang, setLang] = useState<Lang>('ja');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('lang');
    if (requested === 'en' || requested === 'ja') {
      setLang(requested);
    } else if (window.navigator.language.toLowerCase().startsWith('en')) {
      setLang('en');
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = copy[lang];

  return (
    <div className="space-y-12 text-center py-24">
      <div className="flex justify-center gap-2">
        {(['ja', 'en'] as Lang[]).map(l => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={
              lang === l
                ? 'px-4 py-2 bg-boundary-blue text-boundary-silver rounded border border-boundary-cyan transition-colors duration-300'
                : 'px-4 py-2 bg-transparent text-boundary-mist rounded border border-boundary-mist/30 hover:text-boundary-silver hover:border-boundary-cyan transition-colors duration-300'
            }
          >
            {l === 'ja' ? '日本語' : 'English'}
          </button>
        ))}
      </div>

      <header>
        <h1 className="chapter-title">404</h1>
        <p className="text-boundary-cyan text-lg">{t.subtitle}</p>
      </header>

      <div className="boundary-line" />

      <section className="space-y-6">
        <div className="simulator-container">
          {t.monologues.map(line => (
            <p key={line} className="monologue">
              {line}
            </p>
          ))}
          <p className="text-boundary-mist/70 text-sm">{t.signature}</p>
        </div>
      </section>

      <a
        href={link('/')}
        className="inline-block px-6 py-3 bg-boundary-blue text-boundary-silver rounded hover:bg-boundary-blue/80 transition-colors duration-300"
      >
        {t.backToTop}
      </a>

      <div className="boundary-line" />

      <section className="space-y-6 text-left">
        <h2 className="text-3xl font-serif text-boundary-silver text-center">
          {t.chapterListHeading}
        </h2>
        <p className="text-boundary-mist text-center">{t.chapterListLead}</p>
        <div className="grid md:grid-cols-2 gap-4">
          {chapters.map(chapter => (
            <a
              key={chapter.id}
              href={link(chapter.path)}
              className="simulator-container hover:border-boundary-cyan transition-all duration-300 cursor-pointer group"
            >
              <h3 className="text-xl text-boundary-cyan mb-3 group-hover:text-boundary-silver transition-colors">
                {lang === 'en'
                  ? (chapter.titleEn ?? chapter.title)
                  : chapter.title}
              </h3>
              <p className="text-boundary-mist text-sm leading-relaxed">
                {lang === 'en'
                  ? (chapter.descriptionEn ?? chapter.description)
                  : chapter.description}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
