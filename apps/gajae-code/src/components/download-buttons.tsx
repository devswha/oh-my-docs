'use client';

import { useEffect, useState } from 'react';

const RELEASES_API = 'https://api.github.com/repos/devswha/claudecodeui/releases/latest';
export const RELEASES_PAGE = 'https://github.com/devswha/claudecodeui/releases';

type DesktopOs = 'mac' | 'windows' | 'linux';

type Asset = { name: string; browser_download_url: string; size: number };

type LatestRelease = { tag: string; assets: Asset[] };

type Labels = {
  detected: string;
  downloadFor: string;
  allDownloads: string;
  pending: string;
  pendingDesc: string;
  releasesPage: string;
  checksum: string;
};

const OS_LABEL: Record<DesktopOs, string> = { mac: 'macOS', windows: 'Windows', linux: 'Linux' };

function detectOs(): DesktopOs {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'mac';
  if (ua.includes('win')) return 'windows';
  return 'linux';
}

function assetOs(name: string): DesktopOs | null {
  if (name.endsWith('.dmg')) return 'mac';
  if (name.endsWith('.exe')) return 'windows';
  if (name.endsWith('.AppImage') || name.endsWith('.deb')) return 'linux';
  return null;
}

function formatSize(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(0)} MB`;
}

export function DownloadButtons({ labels }: { labels: Labels }) {
  const [release, setRelease] = useState<LatestRelease | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'empty'>('loading');
  const [os, setOs] = useState<DesktopOs>('linux');

  useEffect(() => {
    setOs(detectOs());
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(RELEASES_API);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as { tag_name?: string; assets?: Asset[] };
        const desktopAssets = (json.assets ?? []).filter((a) => assetOs(a.name) !== null);
        if (cancelled) return;
        if (desktopAssets.length === 0) {
          setState('empty');
          return;
        }
        setRelease({ tag: json.tag_name ?? '', assets: desktopAssets });
        setState('ready');
      } catch {
        if (!cancelled) setState('empty');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (state === 'loading') {
    return <div className="rounded-2xl border border-fd-border bg-fd-card p-6 text-fd-muted-foreground">…</div>;
  }

  if (state === 'empty' || !release) {
    return (
      <div className="rounded-2xl border border-fd-border bg-fd-card p-6">
        <div className="font-bold">{labels.pending}</div>
        <p className="mt-2 text-sm text-fd-muted-foreground">{labels.pendingDesc}</p>
        <a href={RELEASES_PAGE} className="mt-4 inline-block rounded-full border border-fd-border px-4 py-2 text-sm font-semibold" target="_blank" rel="noreferrer">
          {labels.releasesPage}
        </a>
      </div>
    );
  }

  const primary = release.assets.filter((a) => assetOs(a.name) === os);
  const rest = release.assets.filter((a) => assetOs(a.name) !== os);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-fd-border bg-fd-card p-6">
        <div className="text-sm text-fd-muted-foreground">
          {labels.detected}: <span className="font-semibold text-fd-foreground">{OS_LABEL[os]}</span> · {release.tag}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {primary.map((a) => (
            <a key={a.name} href={a.browser_download_url} className="rounded-full bg-fd-primary px-5 py-3 font-semibold text-fd-primary-foreground">
              {labels.downloadFor} {OS_LABEL[os]} · {a.name.split('.').pop()} ({formatSize(a.size)})
            </a>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-fd-border bg-fd-card p-6">
        <div className="font-bold">{labels.allDownloads}</div>
        <ul className="mt-3 space-y-2 text-sm">
          {[...primary, ...rest].map((a) => (
            <li key={a.name}>
              <a href={a.browser_download_url} className="text-fd-primary underline-offset-4 hover:underline">
                {a.name}
              </a>
              <span className="text-fd-muted-foreground"> · {OS_LABEL[assetOs(a.name) as DesktopOs]} · {formatSize(a.size)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-fd-muted-foreground">
          {labels.checksum}: <a href={RELEASES_PAGE} className="underline-offset-4 hover:underline" target="_blank" rel="noreferrer">SHASUMS256-*.txt</a>
        </p>
      </div>
    </div>
  );
}
