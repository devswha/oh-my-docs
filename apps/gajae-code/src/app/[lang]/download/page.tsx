import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { DownloadButtons, RELEASES_PAGE } from '@/components/download-buttons';
import { i18n } from '@/lib/i18n';
import type { Metadata } from 'next';

type Lang = 'en' | 'ko' | 'zh' | 'ja';

const translations = {
  en: {
    metaTitle: 'Download - Gajae-Code Desktop',
    metaDescription: 'Download the Gajae-Code desktop app for macOS, Windows, and Linux.',
    badge: 'Desktop app · gjc',
    title: 'Gajae-Code Desktop',
    subtitle: 'Your gjc sessions in a desktop window — local server, live tmux sessions, mobile-style chat.',
    prereqTitle: 'Before you start',
    prereqs: [
      ['gjc CLI required', 'The desktop app drives your locally installed gjc. Install it first (bun install -g gajae-code) and sign in once from a terminal.'],
      ['Your account, your machine', 'The app reuses your local gjc credentials (~/.gjc). Nothing is sent anywhere new.'],
      ['Live tmux features', 'Watching and steering live tmux gjc sessions works on macOS and Linux. On Windows the app runs in chat/browse mode.'],
    ],
    labels: {
      detected: 'Detected OS',
      downloadFor: 'Download for',
      allDownloads: 'All downloads',
      pending: 'First public build is on the way',
      pendingDesc: 'The desktop release pipeline is live, but the first public build has not been published yet. Check the releases page — this page will light up automatically when assets land.',
      releasesPage: 'Open GitHub releases',
      checksum: 'Verify downloads with the checksum files on the release',
    },
    installTitle: 'Install notes',
    notes: [
      ['macOS', 'The app is not notarized yet. On first launch, right-click the app and choose Open (or run: xattr -dr com.apple.quarantine "/Applications/GajaeCode.app").'],
      ['Windows', 'SmartScreen may warn about an unknown publisher. Choose "More info" → "Run anyway".'],
      ['Linux (AppImage)', 'Make it executable and run: chmod +x gajaecode-desktop-*.AppImage && ./gajaecode-desktop-*.AppImage'],
      ['Linux (deb)', 'sudo apt install ./gajaecode-desktop-*-linux-amd64.deb, then launch "GajaeCode" from your app menu.'],
    ],
    docs: 'View docs',
    home: 'Back to home',
  },
  ko: {
    metaTitle: '다운로드 - 가재코드 데스크톱',
    metaDescription: '가재코드(gjc) 데스크톱 앱을 macOS, Windows, Linux용으로 내려받으세요.',
    badge: '데스크톱 앱 · gjc',
    title: '가재코드 데스크톱',
    subtitle: '터미널의 gjc 세션을 데스크톱 창으로 — 로컬 서버, 라이브 tmux 세션, 채팅형 UI.',
    prereqTitle: '시작하기 전에',
    prereqs: [
      ['gjc CLI 필요', '데스크톱 앱은 로컬에 설치된 gjc를 구동합니다. 먼저 설치하고(bun install -g gajae-code) 터미널에서 한 번 로그인해 두세요.'],
      ['내 계정, 내 컴퓨터', '앱은 로컬 gjc 로그인 정보(~/.gjc)를 그대로 사용합니다. 새로운 곳으로 아무것도 전송하지 않습니다.'],
      ['라이브 tmux 기능', '떠 있는 tmux gjc 세션 관찰·지시는 macOS·Linux에서 동작합니다. Windows는 채팅/열람 모드로 동작합니다.'],
    ],
    labels: {
      detected: '감지된 OS',
      downloadFor: '다운로드:',
      allDownloads: '전체 다운로드',
      pending: '첫 공개 빌드 준비 중',
      pendingDesc: '데스크톱 릴리스 파이프라인은 준비됐고, 첫 공개 빌드가 아직 게시되지 않았습니다. 릴리스가 올라오면 이 페이지에 자동으로 나타납니다.',
      releasesPage: 'GitHub 릴리스 열기',
      checksum: '릴리스의 체크섬 파일로 다운로드를 검증하세요',
    },
    installTitle: '설치 안내',
    notes: [
      ['macOS', '아직 공증(notarize)되지 않았습니다. 처음 열 때 앱을 우클릭 → 열기 (또는 터미널에서 xattr -dr com.apple.quarantine "/Applications/GajaeCode.app").'],
      ['Windows', 'SmartScreen이 알 수 없는 게시자 경고를 띄울 수 있습니다. "추가 정보" → "실행"을 선택하세요.'],
      ['Linux (AppImage)', '실행 권한을 주고 실행: chmod +x gajaecode-desktop-*.AppImage && ./gajaecode-desktop-*.AppImage'],
      ['Linux (deb)', 'sudo apt install ./gajaecode-desktop-*-linux-amd64.deb 후 앱 메뉴에서 "GajaeCode"를 실행하세요.'],
    ],
    docs: '문서 보기',
    home: '홈으로',
  },
  zh: {
    metaTitle: '下载 - Gajae-Code 桌面版',
    metaDescription: '下载适用于 macOS、Windows 和 Linux 的 Gajae-Code 桌面应用。',
    badge: '桌面应用 · gjc',
    title: 'Gajae-Code 桌面版',
    subtitle: '把终端里的 gjc 会话装进桌面窗口 — 本地服务器、实时 tmux 会话、聊天式界面。',
    prereqTitle: '开始之前',
    prereqs: [
      ['需要 gjc CLI', '桌面应用驱动本地安装的 gjc。请先安装（bun install -g gajae-code）并在终端登录一次。'],
      ['你的账号，你的机器', '应用直接复用本地 gjc 凭据（~/.gjc），不会向任何新位置发送数据。'],
      ['实时 tmux 功能', '观察和指挥 tmux gjc 会话支持 macOS 和 Linux；Windows 以聊天/浏览模式运行。'],
    ],
    labels: {
      detected: '检测到的系统',
      downloadFor: '下载:',
      allDownloads: '全部下载',
      pending: '首个公开版本即将发布',
      pendingDesc: '桌面发布流水线已就绪，首个公开版本尚未发布。发布后此页面会自动显示下载项。',
      releasesPage: '打开 GitHub Releases',
      checksum: '请用发布页的校验和文件验证下载',
    },
    installTitle: '安装说明',
    notes: [
      ['macOS', '应用尚未公证。首次启动请右键点按应用并选择"打开"。'],
      ['Windows', 'SmartScreen 可能提示未知发布者，选择"更多信息"→"仍要运行"。'],
      ['Linux (AppImage)', 'chmod +x gajaecode-desktop-*.AppImage && ./gajaecode-desktop-*.AppImage'],
      ['Linux (deb)', 'sudo apt install ./gajaecode-desktop-*-linux-amd64.deb'],
    ],
    docs: '查看文档',
    home: '返回首页',
  },
  ja: {
    metaTitle: 'ダウンロード - Gajae-Code デスクトップ',
    metaDescription: 'macOS・Windows・Linux 向け Gajae-Code デスクトップアプリのダウンロード。',
    badge: 'デスクトップアプリ · gjc',
    title: 'Gajae-Code デスクトップ',
    subtitle: 'ターミナルの gjc セッションをデスクトップウィンドウへ — ローカルサーバー、ライブ tmux セッション、チャット UI。',
    prereqTitle: 'はじめる前に',
    prereqs: [
      ['gjc CLI が必要', 'デスクトップアプリはローカルにインストールされた gjc を動かします。先にインストールし（bun install -g gajae-code）、ターミナルで一度サインインしてください。'],
      ['あなたのアカウント、あなたのマシン', 'アプリはローカルの gjc 資格情報（~/.gjc）をそのまま使います。新しい送信先はありません。'],
      ['ライブ tmux 機能', 'tmux gjc セッションの観察・指示は macOS と Linux で動作します。Windows はチャット/閲覧モードです。'],
    ],
    labels: {
      detected: '検出された OS',
      downloadFor: 'ダウンロード:',
      allDownloads: 'すべてのダウンロード',
      pending: '最初の公開ビルドは準備中',
      pendingDesc: 'デスクトップのリリースパイプラインは稼働済みで、最初の公開ビルドはまだ公開されていません。公開されるとこのページに自動で表示されます。',
      releasesPage: 'GitHub Releases を開く',
      checksum: 'リリースのチェックサムでダウンロードを検証してください',
    },
    installTitle: 'インストールメモ',
    notes: [
      ['macOS', 'まだ公証されていません。初回はアプリを右クリックして「開く」を選択してください。'],
      ['Windows', 'SmartScreen が警告する場合は「詳細情報」→「実行」を選択。'],
      ['Linux (AppImage)', 'chmod +x gajaecode-desktop-*.AppImage && ./gajaecode-desktop-*.AppImage'],
      ['Linux (deb)', 'sudo apt install ./gajaecode-desktop-*-linux-amd64.deb'],
    ],
    docs: 'ドキュメント',
    home: 'ホームへ',
  },
} as const;

function langPrefix(lang: Lang) { return lang === i18n.defaultLanguage ? '' : `/${lang}`; }

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[(lang as Lang) in translations ? (lang as Lang) : 'en'];
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function Download({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const key = ((lang as Lang) in translations ? lang : 'en') as Lang;
  const t = translations[key];
  const prefix = langPrefix(key);
  return (
    <HomeLayout>
      <main className="relative mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 py-16 sm:py-24">
        <section className="space-y-6">
          <div className="inline-flex rounded-full border border-fd-border bg-fd-card px-3 py-1 text-sm text-fd-muted-foreground">{t.badge}</div>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">{t.title}</h1>
          <p className="text-lg text-fd-muted-foreground">{t.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={`${prefix}/docs`} className="rounded-full border border-fd-border px-5 py-3 font-semibold">{t.docs}</Link>
            <Link href={`${prefix}/`} className="rounded-full border border-fd-border px-5 py-3 font-semibold">{t.home}</Link>
          </div>
        </section>

        <DownloadButtons labels={t.labels} />

        <section className="rounded-3xl border border-fd-border bg-fd-card p-8">
          <h2 className="text-2xl font-bold">{t.prereqTitle}</h2>
          <div className="mt-6 space-y-4">
            {t.prereqs.map(([title, desc]) => (
              <div key={title}>
                <div className="font-bold">{title}</div>
                <div className="text-sm text-fd-muted-foreground">{desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-fd-border bg-fd-card p-8">
          <h2 className="text-2xl font-bold">{t.installTitle}</h2>
          <div className="mt-6 space-y-4">
            {t.notes.map(([osName, note]) => (
              <div key={osName}>
                <div className="font-bold">{osName}</div>
                <div className="text-sm text-fd-muted-foreground break-all">{note}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-fd-muted-foreground">
            <a href={RELEASES_PAGE} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">GitHub releases →</a>
          </p>
        </section>
      </main>
    </HomeLayout>
  );
}
