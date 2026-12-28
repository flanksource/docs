import React from 'react';
import { FaDollarSign, FaFilePowerpoint, FaFileWord, FaImage, FaRobot } from 'react-icons/fa';
import { RiOpenaiFill } from 'react-icons/ri';
import {
  SiApachemaven, SiApple, SiClaude, SiClickhouse, SiDatabricks, SiDeepseek, SiDocker, SiDuckdb, SiEslint, SiGit, SiGithub, SiGithubactions, SiGo, SiGooglechrome, SiGooglegemini, SiGradle, SiJest, SiKubernetes, SiLinux, SiMarkdown,
  SiMysql, SiNpm, SiPnpm, SiPostgresql, SiPython, SiReact, SiSqlite, SiTypescript, SiVitest,
} from 'react-icons/si';
import {
  VscAccount, VscArrowSwap, VscBeaker, VscBug, VscCheck, VscChecklist, VscCloudDownload, VscComment, VscDatabase, VscDebugStart, VscDiff, VscEye, VscFile, VscFilePdf, VscFiles, VscFolder, VscGear, VscGitCommit, VscGraph, VscHistory,
  VscKey, VscLayers, VscListTree, VscLock, VscOrganization, VscPackage, VscRepoPush, VscSearch, VscServer, VscShield, VscSync, VscTable, VscTerminal, VscTrash, VscVscode, VscWand, VscWatch,
} from 'react-icons/vsc';

const ORANGE = '#FB923C';
const BLUE = '#38BDF8';
const GREEN = '#4ADE80';
const VIOLET = '#B6A3FF';
const YELLOW = '#FACC15';
const BRIGHT = 'rgb(var(--ink-100))';
const SOFT = 'rgb(var(--ink-300))';

// The colours are picked for dark pages. --fs-shade darkens them on light ones, where the originals are too pale.
export const shade = color => `color-mix(in srgb, ${color}, #0B1024 var(--fs-shade, 0%))`;
export const tint = (color, percent) => `color-mix(in srgb, ${shade(color)} ${percent}%, transparent)`;

// Brand colours are lightened where the original is too dark for these pages.
const ICONS = {
  actions: [SiGithubactions, '#4C9BFF'], apple: [SiApple, BRIGHT], docker: [SiDocker, '#2496ED'], git: [SiGit, '#F4694B'], github: [SiGithub, BRIGHT],
  go: [SiGo, '#00ADD8'], gradle: [SiGradle, '#4DC9C0'], kubernetes: [SiKubernetes, '#6C9BF5'], linux: [SiLinux, YELLOW], maven: [SiApachemaven, '#EE5D74'],
  npm: [SiNpm, '#EA5A58'], pnpm: [SiPnpm, '#F69220'], python: [SiPython, '#6CB0E8'], sqlite: [SiSqlite, '#58B4EE'], vscode: [VscVscode, '#3BA7F0'],
  chrome: [SiGooglechrome, '#F4B400'], clickhouse: [SiClickhouse, YELLOW], databricks: [SiDatabricks, '#FF6A55'], duckdb: [SiDuckdb, '#FFF000'], eslint: [SiEslint, '#8C8CF7'],
  jest: [SiJest, '#E0567A'], markdown: [SiMarkdown, BRIGHT], mysql: [SiMysql, '#5B9DC9'], postgres: [SiPostgresql, '#6A9BE8'], react: [SiReact, '#61DAFB'],
  typescript: [SiTypescript, '#4C95E0'], vitest: [SiVitest, '#A5D843'], word: [FaFileWord, '#5B9BE6'], powerpoint: [FaFilePowerpoint, '#F0744F'],
  claude: [SiClaude, '#E08A6B'], codex: [RiOpenaiFill, BRIGHT], gemini: [SiGooglegemini, '#8E9BF5'], deepseek: [SiDeepseek, '#7C93FF'],
  bug: [VscBug, '#FB7457'], checklist: [VscChecklist, GREEN], clock: [VscWatch, YELLOW], comment: [VscComment, ORANGE], compare: [VscArrowSwap, BLUE], cost: [FaDollarSign, GREEN],
  file: [VscFile, SOFT], image: [FaImage, VIOLET], pdf: [VscFilePdf, '#FB7457'], person: [VscAccount, ORANGE], table: [VscTable, BLUE], tree: [VscListTree, GREEN],
  agent: [FaRobot, VIOLET], check: [VscCheck, GREEN], commit: [VscGitCommit, ORANGE], database: [VscDatabase, GREEN], diff: [VscDiff, ORANGE],
  download: [VscCloudDownload, BLUE], eye: [VscEye, BLUE], files: [VscFiles, BLUE], folder: [VscFolder, YELLOW], gear: [VscGear, SOFT],
  graph: [VscGraph, ORANGE], history: [VscHistory, VIOLET], key: [VscKey, YELLOW], layers: [VscLayers, GREEN], lint: [VscWand, VIOLET], lock: [VscLock, VIOLET],
  org: [VscOrganization, BLUE], package: [VscPackage, ORANGE], play: [VscDebugStart, GREEN], push: [VscRepoPush, ORANGE], search: [VscSearch, BLUE],
  server: [VscServer, BLUE], shield: [VscShield, GREEN], sync: [VscSync, BLUE], terminal: [VscTerminal, GREEN], test: [VscBeaker, GREEN], trash: [VscTrash, '#FB7457'],
};

function icon(name) {
  const value = ICONS[name];
  if (!value) throw new Error(`Unknown icon "${name}", expected one of ${Object.keys(ICONS).join(', ')}`);
  return value;
}

export function Icon({ name, size = 16, color, className = '' }) {
  const [Glyph, brand] = icon(name);
  return <Glyph size={size} color={shade(color || brand)} className={`shrink-0 ${className}`} aria-hidden="true" />;
}

export function IconTile({ name, size = 34 }) {
  const [Glyph, color] = icon(name);
  return <span aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-lg border border-solid"
    style={{ width: size, height: size, color: shade(color), borderColor: tint(color, 33), backgroundColor: tint(color, 10) }}>
    <Glyph size={Math.round(size * 0.52)} />
  </span>;
}
