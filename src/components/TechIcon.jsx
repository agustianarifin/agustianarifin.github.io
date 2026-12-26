import React, { useId } from 'react';
import {
  siAlpinedotjs,
  siChartdotjs,
  siComposer,
  siCss,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siInertia,
  siJavascript,
  siLaravel,
  siLeaflet,
  siMysql,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siRadixui,
  siReact,
  siRedis,
  siShadcnui,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
  siWhatsapp,
} from 'simple-icons';

const SIMPLE_ICON_MAP = {
  php: siPhp,
  typescript: siTypescript,
  javascript: siJavascript,
  html5: siHtml5,
  css: siCss,
  laravel: siLaravel,
  inertia: siInertia,
  react: siReact,
  nextjs: siNextdotjs,
  tailwindcss: siTailwindcss,
  shadcnui: siShadcnui,
  radixui: siRadixui,
  leaflet: siLeaflet,
  threejs: siThreedotjs,
  mysql: siMysql,
  postgresql: siPostgresql,
  redis: siRedis,
  sqlite: siSqlite,
  whatsapp: siWhatsapp,
  git: siGit,
  github: siGithub,
  vite: siVite,
  postman: siPostman,
  composer: siComposer,
  alpinejs: siAlpinedotjs,
  chartjs: siChartdotjs,
};

// Calibrated high-contrast (>= 3:1) icon colors for Dark Mode surfaces (#111827 / #162032)
const DARK_ICON_COLORS = {
  php: '#a5b4fc',
  typescript: '#60a5fa',
  javascript: '#facc15',
  sql: '#94a3b8',
  html5: '#fb923c',
  css: '#c084fc',
  laravel: '#ff5c52',
  inertia: '#c084fc',
  'rest-api': '#e2e8f0',
  reverb: '#f87171',
  rbac: '#cbd5e1',
  react: '#38bdf8',
  nextjs: '#f8fafc',
  tailwindcss: '#38bdf8',
  shadcnui: '#f8fafc',
  radixui: '#f1f5f9',
  leaflet: '#4ade80',
  threejs: '#f8fafc',
  mysql: '#7dd3fc',
  postgresql: '#93c5fd',
  redis: '#f87171',
  sqlite: '#7dd3fc',
  payment: '#e2e8f0',
  whatsapp: '#4ade80',
  pest: '#c084fc',
  git: '#fb7185',
  github: '#f8fafc',
  vite: '#c4b5fd',
  postman: '#fb923c',
  composer: '#d6a37a',
  alpinejs: '#38bdf8',
  chartjs: '#fb7185',
  pdf: '#f87171',
  spreadsheet: '#4ade80',
  antigravity: '#7cd7ed',
  gemini: '#a5b4fc',
};

const LABEL_ICON_MATCHERS = [
  { test: /laravel\s*(reverb|echo)/i, icon: 'reverb', color: '#E03124' },
  { test: /websocket/i, icon: 'reverb', color: '#0f172a' },
  { test: /laravel/i, icon: 'laravel', color: '#FF2D20' },
  { test: /inertia/i, icon: 'inertia', color: '#7E22CE' },
  { test: /react/i, icon: 'react', color: '#087EA4' },
  { test: /next\.?js/i, icon: 'nextjs', color: '#0f172a' },
  { test: /typescript/i, icon: 'typescript', color: '#3178C6' },
  { test: /javascript/i, icon: 'javascript', color: '#D97706' },
  { test: /tailwind/i, icon: 'tailwindcss', color: '#0284C7' },
  { test: /shadcn/i, icon: 'shadcnui', color: '#0f172a' },
  { test: /radix/i, icon: 'radixui', color: '#161618' },
  { test: /leaflet/i, icon: 'leaflet', color: '#199900' },
  { test: /three\.?js/i, icon: 'threejs', color: '#0f172a' },
  { test: /alpine/i, icon: 'alpinejs', color: '#0E7490' },
  { test: /chart\.?js/i, icon: 'chartjs', color: '#E11D48' },
  { test: /mysql/i, icon: 'mysql', color: '#4479A1' },
  { test: /postgres/i, icon: 'postgresql', color: '#3358CC' },
  { test: /redis/i, icon: 'redis', color: '#DC2626' },
  { test: /sqlite/i, icon: 'sqlite', color: '#003B57' },
  { test: /eloquent|orm|\bsql\b/i, icon: 'sql', color: '#334155' },
  { test: /postman/i, icon: 'postman', color: '#D9480F' },
  { test: /modular|composer/i, icon: 'composer', color: '#885630' },
  { test: /duitku|payment/i, icon: 'payment', color: '#0f172a' },
  { test: /whatsapp|\bwa\b/i, icon: 'whatsapp', color: '#15803D' },
  { test: /browsershot|pdf/i, icon: 'pdf', color: '#DC2626' },
  { test: /spreadsheet|excel/i, icon: 'spreadsheet', color: '#15803D' },
  { test: /rest.*api/i, icon: 'rest-api', color: '#0f172a' },
  { test: /rbac|auth/i, icon: 'rbac', color: '#334155' },
  { test: /pest|larastan/i, icon: 'pest', color: '#7E22CE' },
  { test: /github/i, icon: 'github', color: '#181717' },
  { test: /\bgit\b/i, icon: 'git', color: '#E03124' },
  { test: /vite/i, icon: 'vite', color: '#6D28D9' },
  { test: /html/i, icon: 'html5', color: '#E34F26' },
  { test: /css/i, icon: 'css', color: '#663399' },
  { test: /antigravity/i, icon: 'antigravity', color: '#4285F4' },
  { test: /gemini/i, icon: 'gemini', color: '#4285F4' },
  { test: /\bphp\b/i, icon: 'php', color: '#777BB4' },
];

export function resolveTechMeta(label) {
  for (const matcher of LABEL_ICON_MATCHERS) {
    if (matcher.test.test(label)) {
      return { icon: matcher.icon, color: matcher.color };
    }
  }
  return { icon: 'rest-api', color: '#334155' };
}

function CustomTechGlyph({ name, size, style }) {
  const uid = useId().replace(/:/g, '');
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    className: 'tech-icon-svg shrink-0',
    style,
  };

  switch (name) {
    case 'sql':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" />
          <path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />
        </svg>
      );
    case 'rest-api':
      return (
        <svg {...shared}>
          <path d="M7 8 3 12l4 4" />
          <path d="m17 8 4 4-4 4" />
          <path d="m14 5-4 14" />
        </svg>
      );
    case 'reverb':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <path d="M8.4 8.4a5.1 5.1 0 0 0 0 7.2" />
          <path d="M15.6 8.4a5.1 5.1 0 0 1 0 7.2" />
          <path d="M5.3 5.3a9.5 9.5 0 0 0 0 13.4" />
          <path d="M18.7 5.3a9.5 9.5 0 0 1 0 13.4" />
        </svg>
      );
    case 'rbac':
      return (
        <svg {...shared}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8.1 7 9.5 4-1.4 7-5 7-9.5V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.6-3.8" />
        </svg>
      );
    case 'payment':
      return (
        <svg {...shared}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
          <path d="M2.5 10h19" />
          <path d="M6.5 14.5h4" />
        </svg>
      );
    case 'pest':
      return (
        <svg {...shared}>
          <path d="M9 3h6" />
          <path d="M10 3v5.4l-4.6 8.1A2 2 0 0 0 7.1 19.5h9.8a2 2 0 0 0 1.7-3L14 8.4V3" />
          <path d="m9.6 14.4 1.6 1.6 3.2-3.2" />
        </svg>
      );
    case 'pdf':
      return (
        <svg {...shared}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
          <path d="M14 3v5h5" />
          <path d="M8.5 13h7" />
          <path d="M8.5 16.5h4.5" />
        </svg>
      );
    case 'spreadsheet':
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9.5h18" />
          <path d="M3 14.5h18" />
          <path d="M9.5 4v16" />
        </svg>
      );
    case 'gemini': {
      const clipId = `gem-clip-${uid}`;
      const redId = `gem-red-${uid}`;
      const yellowId = `gem-yellow-${uid}`;
      const greenId = `gem-green-${uid}`;
      const blueId = `gem-blue-${uid}`;
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <defs>
            <clipPath id={clipId}>
              <path d={siGooglegemini.path} />
            </clipPath>
            <radialGradient id={blueId} cx="78%" cy="52%" r="64%">
              <stop offset="0%" stopColor="#3186FF" />
              <stop offset="65%" stopColor="#4285F4" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={redId} cx="50%" cy="14%" r="58%">
              <stop offset="0%" stopColor="#EA4335" />
              <stop offset="55%" stopColor="#F25C54" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={yellowId} cx="14%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#FBBC04" />
              <stop offset="58%" stopColor="#FCD34D" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FBBC04" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={greenId} cx="46%" cy="86%" r="58%">
              <stop offset="0%" stopColor="#34A853" />
              <stop offset="55%" stopColor="#34A853" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <rect width="24" height="24" fill="#4285F4" />
            <rect width="24" height="24" fill={`url(#${greenId})`} />
            <rect width="24" height="24" fill={`url(#${yellowId})`} />
            <rect width="24" height="24" fill={`url(#${redId})`} />
            <rect width="24" height="24" fill={`url(#${blueId})`} />
          </g>
        </svg>
      );
    }
    case 'antigravity':
      return (
        <img
          src="/images/icons/antigravity-logo.webp"
          alt=""
          aria-hidden="true"
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="block shrink-0 object-contain select-none"
          style={{ width: size, height: size }}
        />
      );
    default:
      return null;
  }
}

export default function TechIcon({ name, color, size = 22 }) {
  const brandIcon = SIMPLE_ICON_MAP[name];
  const lightColor = color || (brandIcon ? `#${brandIcon.hex}` : '#0f172a');
  const darkColor = DARK_ICON_COLORS[name] || '#e2e8f0';
  const style = {
    '--icon-light': lightColor,
    '--icon-dark': darkColor,
  };

  if (brandIcon) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="tech-icon-svg shrink-0"
        style={style}
      >
        <path d={brandIcon.path} />
      </svg>
    );
  }

  return <CustomTechGlyph name={name} size={size} style={style} />;
}

export function TechTag({
  label,
  as = 'span',
  variant = 'default',
  className = '',
  style,
}) {
  const { icon, color } = resolveTechMeta(label);
  const Component = as;

  const variantClasses =
    variant === 'compact'
      ? 'inline-flex items-center gap-1.5 rounded-md border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]'
      : variant === 'drawer'
        ? 'inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glass-strong)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-code text-xs font-medium text-[var(--text-primary)]'
        : 'inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]';

  return (
    <Component className={`${variantClasses} ${className}`.trim()} style={style}>
      <TechIcon name={icon} color={color} size={13} />
      <span>{label}</span>
    </Component>
  );
}
