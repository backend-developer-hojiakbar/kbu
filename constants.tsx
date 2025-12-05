import React from 'react';
import { Page, NewsArticle, EducationResource } from './types';

// Icons
export const BriefcaseIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H18.75V6a3 3 0 00-3-3h-6a3 3 0 00-3 3zM12 15.75a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
    <path d="M6 20.25V18.75a.75.75 0 01.75-.75h10.5a.75.75 0 01.75.75v1.5H6z" />
  </svg>
);

export const CheckBadgeIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12c0 1.357-.6 2.573-1.549 3.397a4.49 4.49 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.491 4.491 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg>
);

export const DocumentTextIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a.375.375 0 01-.375-.375V6.75A3.75 3.75 0 009 3H5.625zM12.75 12.75a.75.75 0 000-1.5H8.25a.75.75 0 000 1.5h4.5zM10.5 15.75a.75.75 0 01.75-.75h.75a.75.75 0 010 1.5h-.75a.75.75 0 01-.75-.75z" clipRule="evenodd" /><path d="M14.25 9.75a.375.375 0 00-.375-.375V6.375c0-1.036.84-1.875 1.875-1.875h1.875v1.875c0 1.036-.84 1.875-1.875 1.875h-1.5z" /></svg>
);

export const ChartBarIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 4.5a.75.75 0 00-1.5 0v15a.75.75 0 001.5 0v-15z" /><path d="M4.5 10.5a.75.75 0 00-1.5 0v9a.75.75 0 001.5 0v-9z" /><path fillRule="evenodd" d="M2.25 6a.75.75 0 000 1.5h19.5a.75.75 0 000-1.5H2.25zM16.5 13.5a.75.75 0 00-1.5 0v6a.75.75 0 001.5 0v-6z" clipRule="evenodd" /></svg>
);

export const ScaleIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.528 1.928A.75.75 0 016 1.5h12a.75.75 0 01.472.428l3.646 7.292a.75.75 0 010 .658l-3.646 7.292a.75.75 0 01-.472.428H6a.75.75 0 01-.472-.428L1.882 9.878a.75.75 0 010-.658l3.646-7.292zM2.25 12l3.375-6.75h12.75L21.75 12l-3.375 6.75H5.625L2.25 12z" clipRule="evenodd" /><path fillRule="evenodd" d="M12 17.25a.75.75 0 01-.75-.75V8.25a.75.75 0 011.5 0v8.25a.75.75 0 01-.75.75zM16.5 12a.75.75 0 01-.75-.75V9a.75.75 0 011.5 0v2.25a.75.75 0 01-.75.75zM7.5 12a.75.75 0 01-.75-.75V9A.75.75 0 017.5 9v2.25a.75.75 0 01-.75.75z" clipRule="evenodd" /></svg>
);

// FIX: Added missing icons
export const Bars3Icon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
);

export const XMarkIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
);

export const SearchIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" /></svg>
);

export const BookOpenIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" /></svg>
);

export const RocketLaunchIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.592 2.513a.75.75 0 01.936.465l1.32 3.96a.75.75 0 01-.465.936l-3.96 1.32a.75.75 0 01-.936-.465l-1.32-3.96a.75.75 0 01.465-.936l3.96-1.32zM8.822 8.822a.75.75 0 011.06 0l5.25 5.25a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 01-1.06-1.06l4.72-4.72-4.72-4.72a.75.75 0 010-1.06zM5.47 18.53a.75.75 0 10-1.06-1.06l-2.22 2.22a.75.75 0 001.06 1.06l2.22-2.22zM3.75 10.5a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75z" /></svg>
);

export const ChatBubbleOvalLeftEllipsisIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM8.25 10.875a.75.75 0 01.75-.75h6a.75.75 0 010 1.5h-6a.75.75 0 01-.75-.75zM8.25 15a.75.75 0 01.75-.75h3a.75.75 0 010 1.5h-3a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const FlagIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M3 3.75A.75.75 0 013.75 3h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 3.75zM3 7.5A.75.75 0 013.75 6h12a.75.75 0 010 1.5h-12A.75.75 0 013 7.5zM3 11.25A.75.75 0 013.75 10.5h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zM3 15A.75.75 0 013.75 14.25h12a.75.75 0 010 1.5h-12A.75.75 0 013 15zm0 3.75A.75.75 0 013.75 18h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const GlobeEuropeAfricaIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25a5.25 5.25 0 015.25 5.25v0a5.25 5.25 0 01-5.25 5.25h-4.5a.75.75 0 010-1.5h4.5a3.75 3.75 0 100-7.5h-4.5a.75.75 0 010-1.5h4.5A5.25 5.25 0 0112 2.25z" /><path fillRule="evenodd" d="M3.75 10.5a.75.75 0 01.75-.75h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75zM5.25 15.75A.75.75 0 016 15h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const LeafIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 2.25a.75.75 0 01.75.75v18a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z" /><path d="M5.25 5.25a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /><path d="M5.25 9a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 12.75a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 16.5a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /></svg>
);

export const UsersIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 2.25a.75.75 0 01.75.75v18a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z" /><path d="M5.25 5.25a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /><path d="M5.25 9a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 12.75a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 16.5a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /></svg>
);

export const SparklesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L8.25 5.25A.75.75 0 019 4.5zM15 4.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L14.25 5.25A.75.75 0 0115 4.5zM12 10.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L11.25 11.25a.75.75 0 01.75-.75zM18 10.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L17.25 11.25a.75.75 0 01.75-.75zM6 10.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L5.25 11.25A.75.75 0 016 10.5z" clipRule="evenodd" /></svg>
);

export const ChatBubbleLeftRightIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L8.25 5.25A.75.75 0 019 4.5zM15 4.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L14.25 5.25A.75.75 0 0115 4.5zM12 10.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L11.25 11.25a.75.75 0 01.75-.75zM18 10.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L17.25 11.25a.75.75 0 01.75-.75zM6 10.5a.75.75 0 01.75.75l.001 3.254a.75.75 0 01-1.5 0L5.25 11.25A.75.75 0 016 10.5z" clipRule="evenodd" /></svg>
);

export const PresentationChartBarIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 4.5a.75.75 0 00-1.5 0v15a.75.75 0 001.5 0v-15z" /><path d="M4.5 10.5a.75.75 0 00-1.5 0v9a.75.75 0 001.5 0v-9z" /><path fillRule="evenodd" d="M2.25 6a.75.75 0 000 1.5h19.5a.75.75 0 000-1.5H2.25zM16.5 13.5a.75.75 0 00-1.5 0v6a.75.75 0 001.5 0v-6z" clipRule="evenodd" /></svg>
);

export const GlobeAltIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM9 11.25a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const WrenchScrewdriverIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 6.75a5.25 5.25 0 015.25 5.25v3.313a.75.75 0 01-1.5 0V12a3.75 3.75 0 10-7.5 0v3.313a.75.75 0 01-1.5 0V12A5.25 5.25 0 0112 6.75z" clipRule="evenodd" /><path d="M8.25 19.5a.75.75 0 01.75-.75h6a.75.75 0 010 1.5h-6a.75.75 0 01-.75-.75z" /></svg>
);

export const LinkIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM15.75 9a.75.75 0 00-1.5 0v1.5H12a.75.75 0 000 1.5h2.25V13.5a.75.75 0 001.5 0v-4.5zM8.25 12a.75.75 0 01.75-.75h2.25V9.75a.75.75 0 011.5 0v4.5a.75.75 0 01-1.5 0V12h-2.25a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const TrophyIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M6 3a3 3 0 013-3h6a3 3 0 013 3v3.75A3.75 3.75 0 0116.5 9h-9A3.75 3.75 0 016 6.75V3zM6.75 10.5A2.25 2.25 0 019 8.25h6a2.25 2.25 0 012.25 2.25v3.44a.75.75 0 01-1.5 0V12a.75.75 0 00-.75-.75H9a.75.75 0 00-.75.75v1.94a.75.75 0 01-1.5 0v-3.44z" clipRule="evenodd" /><path d="M4.5 15.75A2.25 2.25 0 016.75 13.5h10.5a2.25 2.25 0 012.25 2.25v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v.75a.75.75 0 01-1.5 0v-.75z" /><path fillRule="evenodd" d="M8.25 21a.75.75 0 01.75-.75h6a.75.75 0 010 1.5h-6a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const UserGroupIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 2.25a.75.75 0 01.75.75v18a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z" /><path d="M5.25 5.25a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /><path d="M5.25 9a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 12.75a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 16.5a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /></svg>
);

export const ShieldCheckIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A.75.75 0 016 14.25v-1.5a.75.75 0 011.5 0v.409a3.001 3.001 0 015.485 1.486.75.75 0 01-1.47-.265A1.5 1.5 0 009.41 14.25H9a.75.75 0 010-1.5h.75a.75.75 0 01.75.75v.016a4.505 4.505 0 011.233-1.062.75.75 0 01.91 1.189A3 3 0 0012.75 16.5h-1.5a.75.75 0 010-1.5h.582a1.5 1.5 0 001.44-1.129.75.75 0 011.45.394A3.001 3.001 0 0113.91 18.75H12a.75.75 0 010 1.5h2.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-.409a3.001 3.001 0 01-5.485-1.486.75.75 0 011.47.265A1.5 1.5 0 008.59 20.25H9a.75.75 0 010 1.5h-.75a.75.75 0 01-.75-.75v-.016a4.505 4.505 0 01-1.233 1.062.75.75 0 01-.91-1.189A3 3 0 005.25 18h1.5a.75.75 0 010 1.5h-.582a1.5 1.5 0 00-1.44 1.129.75.75 0 01-1.45-.394A3.001 3.001 0 016.09 15.75H6a.75.75 0 01-.69-.433z" clipRule="evenodd" /></svg>
);

export const LightBulbIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25a.75.75 0 01.75.75v.518A7.5 7.5 0 0119.5 10.5a7.5 7.5 0 01-7.5 7.5h-1.5a.75.75 0 010 1.5h.75a6 6 0 006-6 6 6 0 00-6-6H9a.75.75 0 010-1.5h-.75a.75.75 0 01-.75-.75v-.518A7.5 7.5 0 0112 2.25zM12 16a4 4 0 100-8 4 4 0 000 8zm6.41-11.84a1.41 1.41 0 100-2.82 1.41 1.41 0 000 2.82z"/>
    </svg>
);

export const IdentificationIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M3 3.75A.75.75 0 013.75 3h16.5a.75.75 0 01.75.75v16.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V3.75zM6 6.75A.75.75 0 016.75 6h10.5a.75.75 0 010 1.5H6.75A.75.75 0 016 6.75zM6 9.75A.75.75 0 016.75 9h10.5a.75.75 0 010 1.5H6.75a.75.75 0 01-.75-.75zM6 12.75a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H6.75a.75.75 0 01-.75-.75zM6 15.75a.75.75 0 01.75-.75H12a.75.75 0 010 1.5H6.75a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const BanknotesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M3 3.75A.75.75 0 013.75 3h16.5a.75.75 0 01.75.75v16.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V3.75zm6 4.5a.75.75 0 01.75-.75h6.75a.75.75 0 010 1.5h-6.75a.75.75 0 01-.75-.75zm0 3a.75.75 0 01.75-.75H12a.75.75 0 010 1.5H6.75a.75.75 0 01-.75-.75zm0 3a.75.75 0 01.75-.75h6.75a.75.75 0 010 1.5H9.75a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const AcademicCapIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 2.25a.75.75 0 01.75.75v1.5a.75.75 0 01-.75.75h-9a.75.75 0 01-.75-.75V3a.75.75 0 01.75-.75zM9 8.25a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5A.75.75 0 019 8.25zM9.75 11.25a.75.75 0 00-1.5 0v8.25a.75.75 0 001.5 0V11.25zM15.75 11.25a.75.75 0 00-1.5 0v8.25a.75.75 0 001.5 0V11.25z" clipRule="evenodd" /></svg>
);

export const DocumentArrowUpIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a.375.375 0 01-.375-.375V6.75A3.75 3.75 0 009 3H5.625zM12.75 12.75a.75.75 0 000-1.5H8.25a.75.75 0 000 1.5h4.5zM10.5 15.75a.75.75 0 01.75-.75h.75a.75.75 0 010 1.5h-.75a.75.75 0 01-.75-.75z" clipRule="evenodd" /><path d="M14.25 9.75a.375.375 0 00-.375-.375V6.375c0-1.036.84-1.875 1.875-1.875h1.875v1.875c0 1.036-.84 1.875-1.875 1.875h-1.5z" /></svg>
);

export const EnvelopeOpenIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM10.5 11.25a.75.75 0 01.75-.75v.008a.75.75 0 01-1.5 0v-.008a.75.75 0 01.75-.75zm3 0a.75.75 0 01.75.75v.008a.75.75 0 01-1.5 0v-.008a.75.75 0 01.75-.75zM12 15a.75.75 0 01.75.75v.008a.75.75 0 01-1.5 0V15.75A.75.75 0 0112 15z" clipRule="evenodd" /></svg>
);

export const UserPlusIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 2.25a.75.75 0 01.75.75v18a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z" /><path d="M5.25 5.25a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /><path d="M5.25 9a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 12.75a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM5.25 16.5a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" /></svg>
);

export const ShareIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM15.75 9a.75.75 0 00-1.5 0v1.5H12a.75.75 0 000 1.5h2.25V13.5a.75.75 0 001.5 0v-4.5zM8.25 12a.75.75 0 01.75-.75h2.25V9.75a.75.75 0 011.5 0v4.5a.75.75 0 01-1.5 0V12h-2.25a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const CheckCircleIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg> );

export const BuildingOffice2Icon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M4.5 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0zM7.5 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0zM12 2.25a.75.75 0 01.75.75v16.5a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM15.75 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0zM18.75 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0z" clipRule="evenodd" /></svg> );

export const CpuChipIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" /></svg> );

export const UniversalAccessIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm0 2.5a.75.75 0 0 1 .75.75v.313c0 .376-.183.724-.486.929-.248.167-.554.258-.864.258s-.616-.091-.864-.258a1.125 1.125 0 0 1-.486-.929V5.5a.75.75 0 0 1 .75-.75Zm0 4.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-6.75 5.25a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5H5.25Z" /></svg> );

export const SpeakerWaveIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.348 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.945.945 2.56.276 2.56-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 11-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z" /><path d="M15.932 7.757a.75.75 0 011.061 0 6 6 0 010 8.486.75.75 0 01-1.06-1.061 4.5 4.5 0 000-6.364.75.75 0 010-1.06z" /></svg> );

export const ArrowPathIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-4.5a.75.75 0 000 1.5h6a.75.75 0 00.75-.75v-6a.75.75 0 00-1.5 0v4.5l-1.904-1.904a9 9 0 10-14.059 5.311.75.75 0 001.302-1.065A7.499 7.499 0 014.755 10.06z" clipRule="evenodd" /></svg> );

export const PlusIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z" clipRule="evenodd" /></svg> );

export const MinusIcon: React.FC<{className?: string}> = ({ className }) => ( <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M3.75 12a.75.75 0 01.75-.75h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg> );


// Custom Logo/Social Icons
export const KLogoIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 115 100" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="logoGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style={{stopColor: '#10B981'}} /><stop offset="100%" style={{stopColor: '#059669'}} /></linearGradient></defs>
        <g><path d="M 20,0 H 45 C 35,33 35,67 45,100 H 20 Z" fill="url(#logoGrad)"/><path d="M 95,0 L 55,42 V 58 L 95,100 H 115 L 75,50 L 115,0 Z" fill="url(#logoGrad)"/></g>
    </svg>
);

export const TelegramIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.08l16.16-5.8c.7-.25 1.28.24 1.06.94l-2.54 12.08c-.22.87-1.03 1.08-1.75.59l-4.75-3.41-2.25 2.15c-.23.22-.42.41-.69.41z"/></svg>
);

export const FacebookIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
);

export const InstagramIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.16c3.2 0 3.58 0 4.85.07 1.17.07 1.8.25 2.22.42.55.22.96.54 1.4.99.45.44.77.85.99 1.4.17.42.35 1.05.42 2.22.07 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.07 1.17-.25 1.8-.42 2.22-.22.55-.54.96-.99 1.4-.44.45-.85.77-1.4.99-.42.17-1.05.35-2.22.42-1.27.07-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.07-1.8-.25-2.22-.42-.55-.22-.96-.54-1.4-.99-.45-.44-.77-.85-.99-1.4-.17-.42-.35-1.05-.42-2.22C2.16 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85c.07-1.17.25-1.8.42-2.22.22-.55.54-.96.99-1.4.44-.45.85-.77 1.4-.99.42-.17 1.05-.35 2.22-.42C8.42 2.16 8.8 2.16 12 2.16zM12 0C8.74 0 8.33 0 7.05.07 5.75.14 4.9.32 4.31.55 3.52.87 2.87 1.52 2.55 2.31c-.23.59-.41 1.44-.48 2.74C2.07 6.33 2.07 6.74 2.07 10s0 3.67.07 4.95c.07 1.3.25 2.15.48 2.74.32.79.97 1.44 1.76 1.76.59.23 1.44.41 2.74.48 1.28.07 1.69.07 4.95.07s3.67 0 4.95-.07c1.3-.07 2.15-.25 2.74-.48.79-.32 1.44-.97 1.76-1.76.23-.59.41-1.44.48-2.74.07-1.28.07-1.69.07-4.95s0-3.67-.07-4.95c-.07-1.3-.25-2.15-.48-2.74-.32-.79-.97-1.44-1.76-1.76-.59-.23-1.44-.41-2.74-.48C15.67 0 15.26 0 12 0zm0 5.84a6.16 6.16 0 110 12.32 6.16 6.16 0 010-12.32zM12 16a4 4 0 100-8 4 4 0 000 8zm6.41-11.84a1.41 1.41 0 100-2.82 1.41 1.41 0 000 2.82z"/>
    </svg>
);

export const XIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

export const YouTubeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
    </svg>
);

export const QRCodeImage = '/qr.png';

// Education Data
export const EDUCATION_DATA = [
  {
    id: 'edu-1',
    title: 'Biznesni noldan boshlash',
    description: 'Biznes g\'oyani tanlashdan tortib, birinchi mijozni topishgacha bo\'lgan to\'liq qo\'llanma.',
    icon: RocketLaunchIcon,
  },
  {
    id: 'edu-2',
    title: 'Raqamli Marketing Asoslari',
    description: 'Ijtimoiy tarmoqlar (SMM), qidiruv tizimlari (SEO) va kontent-marketing orqali biznesingizni onlayn targ\'ib qiling.',
    icon: GlobeAltIcon,
  },
  {
    id: 'edu-3',
    title: 'Sotuvlarni Oshirish Texnikalari',
    description: 'Mijozlar bilan samarali muloqot qilish, e\'tirozlar bilan ishlash va savdo hajmini oshirish sirlari.',
    icon: ChartBarIcon,
  },
];

// Services Data
export const SERVICES_DATA = [
  {
    id: 'reg-business',
    title: "Biznesni onlayn ro'yxatdan o'tkazish",
    description: "Yakka tartibdagi tadbirkor (YaTT) yoki MChJni uydan chiqmasdan, onlayn tarzda, bosqichma-bosqich ro'yxatdan o'tkazing.",
    category: 'Biznesni boshlash',
    icon: DocumentTextIcon,
  },
  {
    id: 'swot',
    title: 'SWOT-tahlil konstruktori',
    description: 'Biznesingizning kuchli, zaif tomonlari, imkoniyatlari va tahdidlarini tahlil qilish uchun interaktiv vosita.',
    category: 'Biznesni boshlash',
    icon: ScaleIcon,
  },
  {
    id: 'tax-calculator',
    title: 'Aylanmadan olinadigan soliq kalkulyatori',
    description: 'Yillik aylanmasi 1 mlrd so\'mgacha bo\'lgan tadbirkorlar uchun aylanma solig\'ini tez va oson hisoblang.',
    category: 'Moliyaviy xizmatlar',
    icon: BanknotesIcon,
  },
  {
    id: 'loan-calculator',
    title: 'Kredit kalkulyatori',
    description: 'Biznes kreditlari uchun oylik to\'lovlar va umumiy xarajatlarni hisoblab chiqing.',
    category: 'Moliyaviy xizmatlar',
    icon: ChartBarIcon,
  },
  {
    id: 'salary-calculator',
    title: 'Ish haqi kalkulyatori',
    description: 'Xodimning oylik maoshidan ushlanadigan soliqlar va ish beruvchining xarajatlarini hisoblang.',
    category: 'Moliyaviy xizmatlar',
    icon: UserGroupIcon,
  },
  {
    id: 'doc-constructor',
    title: 'Hujjatlar konstruktori',
    description: 'Tayyor shablonlar asosida mehnat shartnomasi, xizmat ko\'rsatish shartnomasi kabi hujjatlarni yarating.',
    category: 'Huquqiy yordam',
    icon: DocumentTextIcon,
  },
  {
    id: 'counterparty-check',
    title: 'Kontragentni tekshirish',
    description: "Hamkorlik qilishdan oldin kompaniyaning STIR (INN) raqami bo'yicha ishonchliligini tekshiring (simulyatsiya).",
    category: 'Huquqiy yordam',
    icon: ShieldCheckIcon,
  },
  {
    id: 'legal-advice',
    title: 'Yuridik maslahat platformasi',
    description: 'Biznesga oid huquqiy savollaringizga javob toping va FAQ bazasidan foydalaning.',
    category: 'Huquqiy yordam',
    icon: ScaleIcon,
  },
  {
    id: 'ai-business-plan',
    title: 'AI Biznes-reja yordamchisi',
    description: "Sun'iy intellekt yordamida biznes g'oyangiz uchun professional biznes-reja tuzilmasini yarating.",
    category: 'Marketing va sotuv',
    icon: LightBulbIcon,
  },
  {
    id: 'ai-marketing-ideas',
    title: 'AI Marketing g\'oyalari generatori',
    description: "O'zbekiston bozoriga moslashtirilgan kreativ marketing g'oyalarini sun'iy intellektdan oling.",
    category: 'Marketing va sotuv',
    icon: SparklesIcon,
  },
  {
    id: 'invoice-generator',
    title: 'Invoys (hisob-faktura) generatori',
    description: 'Mijozlaringiz uchun professional ko\'rinishdagi invoyslarni tezda yarating va PDF formatida yuklab oling.',
    category: 'Operatsion faoliyat',
    icon: DocumentArrowUpIcon,
  },
  {
    id: 'find-support',
    title: 'Davlat tomonidan yordam topish',
    description: 'Biznesingiz uchun mavjud grantlar, subsidiyalar va imtiyozli kredit dasturlarini toping.',
    category: 'Davlat xizmatlari',
    icon: FlagIcon,
  },
];

// News Data
export const NEWS_DATA = [
  {
    id: 'news-1',
    title: "O'zbekistonda raqamli iqtisodiyotni rivojlantirish bo'yicha yangi farmon imzolandi",
    category: 'Qonunchilik',
    publishDate: '20.07.2024',
    imageUrl: 'https://images.unsplash.com/photo-1600880292203-942bb68b3be3?q=80&w=400&auto=format&fit=crop',
    excerpt: "Yangi farmon tadbirkorlar uchun onlayn xizmatlarni soddalashtirish va byurokratiyani kamaytirishga qaratilgan.",
  },
  {
    id: 'news-2',
    title: 'Kichik biznes uchun soliq imtiyozlari muddati uzaytirildi',
    category: 'Soliqlar',
    publishDate: '18.07.2024',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=400&auto=format&fit=crop',
    excerpt: "Aylanmadan olinadigan soliq to'lovchilari uchun amaldagi imtiyozlar 2025-yil oxirigacha saqlanib qoladi.",
  },
  {
    id: 'news-3',
    title: '"Tashkent Business Forum 2024"da yangi startaplar taqdimoti bo\'lib o\'tdi',
    category: 'Tadbirlar',
    publishDate: '15.07.2024',
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400&auto=format&fit=crop',
    excerpt: "Forumda yosh tadbirkorlar o'zlarining innovatsion loyihalarini investorlarga namoyish etishdi.",
  },
];

// Navigation Links
export const NavLinks = [
  { name: "Bosh sahifa", href: "#" },
  { name: "Xizmatlar", href: "#" },
  { name: "Biz haqimizda", href: "#" },
  { name: "Ta'lim", href: "#" },
  { name: "Biznes Yordamchi", href: "#" },
  { name: "Startap Mentor", href: "#" },
  { name: "AI Yordamchi", href: "#" },
  { name: "Murojaatlar", href: "#" },
];

// Strategy Goals Data
export const strategyGoals = [
  {
    icon: FlagIcon,
    title: "Qonun Ustuvorligi va Barqaror Boshqaruv",
    description: "Tadbirkorlik faoliyatini soddalashtirish, byurokratiyani kamaytirish va ishbilarmonlik muhitini yaxshilash. Bizning onlayn xizmatlarimiz sizga shu yo'lda yordam beradi."
  },
  {
    icon: GlobeEuropeAfricaIcon,
    title: "Barqaror Iqtisodiy O'sish",
    description: "Raqamli iqtisodiyotga o'tishni tezlashtirish. Platformamizdagi raqamli vositalar biznesingizni avtomatlashtirish va samaradorligini oshirish imkonini beradi."
  },
  {
    icon: LeafIcon,
    title: "Suv Resurslarini Tejash va Atrof-muhit Muhofazasi",
    description: "Resurslarni tejovchi va 'yashil' texnologiyalarni joriy etish. Kelajakda bu yo'nalishda ham maxsus xizmatlar va maslahatlar taqdim etamiz."
  },
  {
    icon: UsersIcon,
    title: "Ijtimoiy Himoya va Inson Kapitalini Rivojlantirish",
    description: "Zamonaviy bilim va ko'nikmalarga ega tadbirkorlar sinfini shakllantirish. Bizning 'Ta'lim' bo'limimizdagi kurslar orqali doimiy rivojlanib boring."
  }
];

// Testimonials Data
export const testimonials = [
    {
        name: 'Anora Valiyeva',
        role: '"Anor Cafe" asoschisi',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&h=256&auto=format&fit=crop',
        text: '"KBU HUB orqali biznesim uchun barcha kerakli ma\'lumotlarni bir joydan topdim. Ayniqsa, soliq kalkulyatori va hujjatlar konstruktori vaqtimni ancha tejadi. Yangi tadbirkorlar uchun ajoyib manba!"'
    },
    {
        name: 'Sardor Ibragimov',
        role: 'Frilanser, Dasturchi',
        avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=256&h=256&auto=format&fit=crop',
        text: '"Yakka tartibdagi tadbirkor sifatida ro\'yxatdan o\'tish jarayoni bunchalik oson bo\'ladi deb o\'ylamagandim. Platformadagi AI yordamchi esa savollarimga tezda javob berdi. Hammaga tavsiya qilaman!"'
    },
    {
        name: 'Gulchehra Qosimova',
        role: 'Hunarmand, "Guli Crafts"',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop',
        text: '"Marketpleyslarda sotish bo\'yicha qo\'llanma biznesimni onlaynga olib chiqishimga katta turtki bo\'ldi. Davlat dasturlari haqidagi ma\'lumotlar esa moliyaviy yordam olishimga yordam berdi."'
    }
];

// Partners Data
export const partners = [
    { name: 'Soliq.uz', description: 'Davlat Soliq Qo\'mitasi', url: 'https://soliq.uz' },
    { name: 'My.gov.uz', description: 'Yagona interaktiv davlat xizmatlari portali', url: 'https://my.gov.uz' },
    { name: 'Business.gov.uz', description: 'Biznes-ombudsman', url: 'https://business.gov.uz' },
    { name: 'Chamber.uz', description: 'Savdo-sanoat palatasi', url: 'https://chamber.uz' },
    { name: 'IT-Park.uz', description: 'IT Park Uzbekistan', url: 'https://it-park.uz' },
    { name: 'Lex.uz', description: 'Qonunchilik ma\'lumotlari milliy bazasi', url: 'https://lex.uz' },
];

// Featured Service Categories
export const featuredServiceCategories = [
  'Biznesni boshlash',
  'Moliyaviy xizmatlar',
  'Huquqiy yordam'
];

export default {
  NavLinks,
  strategyGoals,
  testimonials,
  partners,
  featuredServiceCategories,
  SERVICES_DATA,
  NEWS_DATA,
  EDUCATION_DATA,
  SearchIcon,
  BookOpenIcon,
  RocketLaunchIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  FlagIcon,
  GlobeEuropeAfricaIcon,
  LeafIcon,
  UsersIcon,
  // ... other exports
};
