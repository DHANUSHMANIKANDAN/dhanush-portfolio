import {
  Layout,
  Repeat,
  Route,
  ArrowLeftRight,
  Webhook,
  Boxes,
  BrainCircuit,
  Network,
  ScanEye,
  Plug,
  Terminal,
  Code2,
} from 'lucide-react';

/**
 * Recognizable minimalist technology icons with cohesive dark/light contrast.
 */
export function TechIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFF"
            d="M12 10.6H8.9l-.2-2.2H12V6.3H6.3l.6 6.4H12v-2.1zm0 5.5l-2.6-.7-.2-1.8H7l.3 3.5 4.7 1.3v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.1h2.9l-.3 2.7-2.6.7v2.3l4.7-1.3.6-6.5H12zm0-4.3v2.1h5.5l.2-2.1H12z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l6-1.6L19.3 3.5H12z" />
          <path fill="#FFF" d="M12 6.3H6.4l.2 2.1H12V6.3zm0 4.3H6.8l.2 2.1H12v-2.1zm0 5.5l-2.6-.7-.2-1.8H7l.3 3.5 4.7 1.3v-2.3z" />
          <path fill="#EBEBEB" d="M17.6 6.3H12v2.1h3.2l-.2 2.2H12v2.1h2.8l-.3 2.7-2.5.7v2.3l4.7-1.3.9-10.8z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M12.9 16.9c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.8-1.9 2.1-1.9.9 0 1.6.3 2 1.2l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.6 2 1.1 2 2.4 0 1.3-1 2.1-2.5 2.1-1.4 0-2.3-.7-2.7-1.6l1.4-.8zm-5.2.1c.2.4.5.8 1 .8.5 0 .8-.2.8-1v-4.9H11v4.9c0 1.6-.9 2.4-2.3 2.4-1.2 0-2-.6-2.3-1.4l1.3-.8z"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M11.6 11.4H9.4v6.7H7.6v-6.7H5.4V9.9h6.2v1.5zm6.5 2c0 1.4-.8 2.2-2.2 2.2-.8 0-1.5-.3-1.9-.9l.9-1.1c.3.4.6.6 1 .6.4 0 .7-.2.7-.5 0-.4-.3-.5-1-.8-1.1-.4-1.6-.9-1.6-1.9 0-1.2.9-2 2.2-2 .8 0 1.4.2 1.9.7l-.8 1.1c-.3-.3-.6-.4-1-.4-.4 0-.6.2-.6.4 0 .3.2.4.9.7 1 .4 1.5.9 1.5 1.9z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#22D3EE" />
          <g fill="none" stroke="#22D3EE" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4.5" fill="#7952B3" />
          <path
            fill="#FFF"
            d="M8.5 6.8h4.2c1.7 0 2.8.8 2.8 2.3 0 1-.6 1.8-1.5 2.1v.1c1.2.2 1.9 1.1 1.9 2.3 0 1.7-1.2 2.6-3.1 2.6H8.5V6.8zm2 3.8h1.8c.8 0 1.3-.4 1.3-1.1 0-.7-.5-1.1-1.3-1.1h-1.8v2.2zm0 4h2c.9 0 1.5-.4 1.5-1.2 0-.8-.5-1.2-1.5-1.2h-2v2.4z"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.7H5.7s-3-.3-3 4.4c0 4.7 2.6 4.5 2.6 4.5h1.6v-2.2s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V5s.4-2.5-4.5-2.5zm-2.4 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.1H12v-.7h6.3s3 .3 3-4.4c0-4.7-2.6-4.5-2.6-4.5h-1.6V10s.1 2.6-2.6 2.6h-4.4s-2.5 0-2.5 2.4V19s-.4 2.5 4.5 2.5zm2.4-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
          />
        </svg>
      );
    case 'django':
    case 'drf':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4" fill="#092E20" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#44B78B"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            {name === 'drf' ? 'RF' : 'dj'}
          </text>
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 3h6M10 3v5.5L5.2 17a2.2 2.2 0 001.9 3.3h9.8a2.2 2.2 0 001.9-3.3L14 8.5V3"
          />
          <path fill="#22D3EE" fillOpacity="0.45" d="M7.6 15.5h8.8l1.2 2.1a.8.8 0 01-.7 1.2H7.1a.8.8 0 01-.7-1.2l1.2-2.1z" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path fill="#FFF" d="M12.9 5.5L7.5 13h4l-.4 5.5L16.5 11h-4l.4-5.5z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2l8.6 5v10L12 22l-8.6-5V7L12 2zm0 2.3L5.4 8.1v7.8L12 19.7l6.6-3.8V8.1L12 4.3z"
          />
          <circle cx="12" cy="12" r="3" fill="#5FA04E" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#00758F" />
          <path fill="#00758F" fillOpacity="0.85" d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6c0 1.66-3.58 3-8 3S4 7.66 4 6z" />
          <path fill="none" stroke="#F29111" strokeWidth="1.4" d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#336791" />
          <path fill="#336791" fillOpacity="0.88" d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6c0 1.66-3.58 3-8 3S4 7.66 4 6z" />
          <path fill="none" stroke="#A5D8FF" strokeWidth="1.3" d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 10.9L13.1 2.6a1.5 1.5 0 00-2.2 0L9.2 4.3l2.2 2.2a1.8 1.8 0 012.3 2.3l2.1 2.1a1.8 1.8 0 11-1.1 1.1l-2-2v5.1a1.8 1.8 0 11-1.5 0V9.9a1.8 1.8 0 01-1-2.3L8.1 5.4 2.6 10.9a1.5 1.5 0 000 2.2l8.3 8.3a1.5 1.5 0 002.2 0l8.3-8.3a1.5 1.5 0 000-2.2z"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#007ACC" d="M17.5 2.5L9.1 10.2 4.8 7 3 8.1v7.8L4.8 17l4.3-3.2 8.4 7.7L21 19.8V4.2l-3.5-1.7zm-.1 5.2v8.6L12.1 12l5.3-4.3z" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path fill="#FFF" d="M8.5 14.2l6.2-6.2 1.4 1.4-6.2 6.2-1.9.5.5-1.9z" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#8B5CF6" d="M21 5.2l-8.6 15.6a.5.5 0 01-.88 0L3 5.2a.5.5 0 01.52-.73L12 6l8.48-1.53a.5.5 0 01.52.73z" />
          <path fill="#FACC15" d="M15.8 3L9.4 4.3l-.4 6.7 2.8-.6-.7 3.6 2-.6-1 5 5.4-10.3-2.9.6L15.8 3z" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="9.5" cy="13.5" r="5.5" fill="#F89939" fillOpacity="0.9" />
          <circle cx="15" cy="9.5" r="4.5" fill="#3499CD" fillOpacity="0.9" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="3" width="3" height="7" rx="1" fill="#6366F1" />
          <rect x="6" y="14" width="3" height="7" rx="1" fill="#6366F1" />
          <rect x="10.5" y="7" width="3" height="10" rx="1" fill="#FACC15" />
          <rect x="15" y="3" width="3" height="11" rx="1" fill="#22D3EE" />
          <rect x="15" y="16" width="3" height="5" rx="1" fill="#E70488" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#4DABCF" d="M12 2.5L4 7v10l8 4.5 8-4.5V7l-8-4.5z" />
          <path fill="#1E3A8A" d="M9 15.5V8.5l6 7V8.5" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'matplotlib':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M12 12L12 3A9 9 0 0120 8z" fill="#F97316" fillOpacity="0.85" />
          <path d="M12 12L20 15A9 9 0 018 20z" fill="#22D3EE" fillOpacity="0.85" />
          <circle cx="12" cy="12" r="2" fill="#FFF" />
        </svg>
      );
    case 'seaborn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 17c3-6 6-10 9-10s6 4 9 10" fill="#8B5CF6" fillOpacity="0.35" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M3 19c4-3 7-8 10-8s5 5 8 8" fill="#22D3EE" fillOpacity="0.3" stroke="#22D3EE" strokeWidth="1.6" />
        </svg>
      );
    case 'responsive':
      return <Layout className={`${className} text-[var(--accent)]`} />;
    case 'hooks':
      return <Repeat className={`${className} text-[var(--accent)]`} />;
    case 'router':
      return <Route className={`${className} text-[var(--accent)]`} />;
    case 'axios':
      return <ArrowLeftRight className={`${className} text-[var(--accent)]`} />;
    case 'api':
      return <Webhook className={`${className} text-[var(--accent)]`} />;
    case 'oop':
      return <Boxes className={`${className} text-[var(--accent)]`} />;
    case 'ml':
      return <BrainCircuit className={`${className} text-[var(--accent)]`} />;
    case 'dl':
      return <Network className={`${className} text-[var(--accent)]`} />;
    case 'cnn':
      return <ScanEye className={`${className} text-[var(--accent)]`} />;
    case 'integration':
      return <Plug className={`${className} text-[var(--accent)]`} />;
    case 'terminal':
      return <Terminal className={`${className} text-[var(--accent)]`} />;
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#00599C" d="M12 2l8.6 5v10L12 22l-8.6-5V7L12 2z" />
          <text x="12" y="15.2" textAnchor="middle" fill="#FFF" fontSize="8.2" fontWeight="700" fontFamily="monospace">
            C++
          </text>
        </svg>
      );
    case 'mui':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#007FFF" d="M2 5.5l6.5 3.7v4.5L5.2 12v4.8L2 15V5.5zm20 0l-6.5 3.7v4.5l3.3-1.7v4.8l3.2-1.8V5.5zM12 11.2L8.5 9.2v4.5l3.5 2 3.5-2V9.2L12 11.2zm0 5.5l-3.5-2v2.9L12 19.6l3.5-2v-2.9l-3.5 2z" />
        </svg>
      );
    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="7.2" r="3.4" fill="none" stroke="#EF4444" strokeWidth="2.1" />
          <circle cx="7.4" cy="15.6" r="3.4" fill="none" stroke="#22C55E" strokeWidth="2.1" />
          <circle cx="16.6" cy="15.6" r="3.4" fill="none" stroke="#3B82F6" strokeWidth="2.1" />
        </svg>
      );
    case 'pycharm':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4" fill="#111827" stroke="#21D789" strokeWidth="1.4" />
          <text x="12" y="15.4" textAnchor="middle" fill="#21D789" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            PC
          </text>
        </svg>
      );
    case 'cursor':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5 4l14 7.5-6.2 1.8L10.4 20 5 4z" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'jupyter':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9" ry="3.8" fill="none" stroke="#F37726" strokeWidth="1.7" />
          <circle cx="5.5" cy="6.2" r="1.4" fill="#9E9E9E" />
          <circle cx="18.2" cy="6.5" r="1.8" fill="#616161" />
          <circle cx="6.5" cy="18.2" r="1.7" fill="#616161" />
        </svg>
      );
    default:
      return <Code2 className={`${className} text-[var(--accent)]`} />;
  }
}
