import React from 'react';
import pkg from '../../package.json';
import { RedDokiaLogo, RedDokiaMark } from '../common/RedDokiaLogo';
import { GitHubBrandIcon, XBrandIcon, type LandingLang } from './landingShared';

export interface LandingFooterProps {
  lang: LandingLang;
  variant?: 'desktop' | 'mobile';
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  lang,
  variant = 'desktop',
}) => {
  const baseUrl = import.meta.env.BASE_URL;
  const examplesUrl = `${baseUrl}examples/`;
  const docsLocalePrefix = lang === 'ko' ? 'docs/ko/' : 'docs/en/';
  const docsUrl = `${baseUrl}${docsLocalePrefix}index.html`;
  const quickStartUrl = `${baseUrl}${docsLocalePrefix}guide/quick-start.html`;
  const themesUrl = `${baseUrl}${docsLocalePrefix}guide/theming-and-i18n.html`;
  const apiDocsUrl = `${baseUrl}${docsLocalePrefix}api/index.html`;

  const prefix = variant === 'mobile' ? 'ldm' : 'ld';

  return (
    <footer className={`${prefix}-footer`}>
      <div className={`${prefix}-container ${prefix}-footer-shell`}>
        <div className={`${prefix}-footer-top`}>
          <div className={`${prefix}-footer-intro`}>
            <div className={`${prefix}-footer-brand-row`}>
              <a
                href={baseUrl}
                className={`${prefix}-brand`}
                aria-label="RedDokia Home"
              >
                <RedDokiaMark size={22} />
                <RedDokiaLogo height={21} />
              </a>
              <span className={`${prefix}-footer-version`}>v{pkg.version}</span>
            </div>
          </div>

          <nav
            className={`${prefix}-footer-columns`}
            aria-label={lang === 'ko' ? '푸터 바로가기' : 'Footer navigation'}
          >
            <div className={`${prefix}-footer-col`}>
              <span className={`${prefix}-footer-col-title`}>
                {lang === 'ko' ? '학습 & 예제' : 'Learn'}
              </span>
              <a href={quickStartUrl}>
                {lang === 'ko' ? '3분 빠른 시작' : 'Quick Start'}
              </a>
              <a href={examplesUrl}>
                {lang === 'ko' ? '20단계 라이브 튜토리얼' : '20-Step Tutorials'}
              </a>
              <a href={`${examplesUrl}?step=mini-canvas-editor`}>
                {lang === 'ko' ? '실전 쇼케이스' : 'Live Showcases'}
              </a>
            </div>

            <div className={`${prefix}-footer-col`}>
              <span className={`${prefix}-footer-col-title`}>
                {lang === 'ko' ? '문서 & API' : 'Reference'}
              </span>
              <a href={docsUrl}>
                {lang === 'ko' ? '가이드 매뉴얼' : 'Documentation'}
              </a>
              <a href={apiDocsUrl}>
                {lang === 'ko' ? 'API 레퍼런스' : 'API Reference'}
              </a>
              <a href={themesUrl}>
                {lang === 'ko' ? '테마 & 다국어' : 'Themes & i18n'}
              </a>
            </div>

            <div className={`${prefix}-footer-col`}>
              <span className={`${prefix}-footer-col-title`}>
                {lang === 'ko' ? '오픈소스' : 'Community'}
              </span>
              <a
                href="https://www.npmjs.com/package/reddokia"
                target="_blank"
                rel="noopener noreferrer"
              >
                npm Registry
              </a>
              <a
                href="https://github.com/redcamel/RedDokia"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://github.com/redcamel/RedDokia/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                {lang === 'ko' ? '이슈 & 피드백' : 'Issues & Feedback'}
              </a>
            </div>
          </nav>
        </div>

        <div className={`${prefix}-footer-bottom`}>
          <div className={`${prefix}-footer-legal`}>
            <span>
              © 2026-present{' '}
              <a
                href="https://github.com/redcamel"
                target="_blank"
                rel="noopener noreferrer"
                className={`${prefix}-footer-author`}
              >
                RedCamel
              </a>
            </span>
          </div>

          <div className={`${prefix}-footer-socials`}>
            <a
              href="https://x.com/redcamel15"
              target="_blank"
              rel="noopener noreferrer"
              className={`${prefix}-footer-github`}
              aria-label="X (Twitter) @redcamel15"
              title="X (Twitter) @redcamel15"
            >
              <XBrandIcon size={16} />
            </a>
            <a
              href="https://github.com/redcamel/RedDokia"
              target="_blank"
              rel="noopener noreferrer"
              className={`${prefix}-footer-github`}
              aria-label="GitHub Repository"
              title="GitHub Repository"
            >
              <GitHubBrandIcon size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
