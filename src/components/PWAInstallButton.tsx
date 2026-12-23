import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Monitor, Share, Smartphone, WifiOff, X } from 'lucide-react';
import type { StudioCopy } from '../data/translations';
import { KALI_APP_LOGO_SRC } from '../data/studioData';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  copy: StudioCopy;
}

export function PWAInstallButton({ copy }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, platform, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowGuide(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={copy.pwa.installBtn}
        title={copy.pwa.installBtn}
        className="espresso-btn-gradient group h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-xl text-white flex items-center gap-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E]"
      >
        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
        <span className="hidden sm:inline">{copy.pwa.installBtn}</span>
        <span className="sm:hidden">{copy.pwa.installShort}</span>
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/78 animate-panel-in"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="relative w-full max-w-md rounded-3xl bg-[#FCFBF9] dark:bg-[#0D0806] border border-[#3D2414]/16 dark:border-[#C4936E]/28 shadow-[0_28px_72px_rgba(0,0,0,0.65)] p-6 sm:p-7"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={copy.pwa.closeBtn}
                className="absolute top-4 end-4 w-9 h-9 rounded-xl bg-[#F4EDE4] dark:bg-[#19100B] border border-[#3D2414]/12 dark:border-[#C4936E]/22 text-[#52392B] dark:text-[#D4A784] hover:border-[#8C5633] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Golden-Rimmed Kali Studio App Icon Preview */}
              <div className="flex items-center gap-4 pe-8">
                <div className="w-16 h-16 rounded-2xl bg-[#180B04] p-1 border border-[#C4936E]/45 shadow-[0_12px_28px_rgba(117,68,38,0.42)] shrink-0 overflow-hidden">
                  <img
                    src={KALI_APP_LOGO_SRC}
                    alt="Kali Studio App Icon"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                <div>
                  <h3
                    id="pwa-install-title"
                    className="text-lg font-extrabold text-[#1B100A] dark:text-[#FBF4EC] leading-tight"
                  >
                    {copy.pwa.modalTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E4536] dark:text-[#B5A090]">
                    {copy.pwa.modalSubtitle}
                  </p>
                </div>
              </div>

              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const accepted = await install();
                    if (accepted) setShowGuide(false);
                  }}
                  className="mt-5 w-full espresso-btn-gradient py-3 rounded-2xl text-sm font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{copy.pwa.nativeCta}</span>
                </button>
              )}

              {/* Cross-Device Instructions (iOS, Android, Desktop) */}
              <div className="mt-5 space-y-2.5">
                <div
                  className={`rounded-2xl p-3.5 border transition-colors ${
                    platform === 'ios'
                      ? 'bg-[#754426]/10 dark:bg-[#754426]/20 border-[#8C5633]/45'
                      : 'bg-white dark:bg-[#140D09] border-[#3D2414]/10 dark:border-[#C4936E]/14'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B100A] dark:text-[#F6E8DA]">
                    <Share className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#D4A784] shrink-0" />
                    <span>{copy.pwa.iosTitle}</span>
                  </div>
                  <ol className="mt-1.5 space-y-1 text-xs text-[#5E4536] dark:text-[#AE9D8F] list-decimal list-inside">
                    <li>{copy.pwa.iosStep1}</li>
                    <li>{copy.pwa.iosStep2}</li>
                  </ol>
                </div>

                <div
                  className={`rounded-2xl p-3.5 border transition-colors ${
                    platform === 'android'
                      ? 'bg-[#754426]/10 dark:bg-[#754426]/20 border-[#8C5633]/45'
                      : 'bg-white dark:bg-[#140D09] border-[#3D2414]/10 dark:border-[#C4936E]/14'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B100A] dark:text-[#F6E8DA]">
                    <Smartphone className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#D4A784] shrink-0" />
                    <span>{copy.pwa.androidTitle}</span>
                  </div>
                  <ol className="mt-1.5 space-y-1 text-xs text-[#5E4536] dark:text-[#AE9D8F] list-decimal list-inside">
                    <li>{copy.pwa.androidStep1}</li>
                    <li>{copy.pwa.androidStep2}</li>
                  </ol>
                </div>

                <div
                  className={`rounded-2xl p-3.5 border transition-colors ${
                    platform === 'desktop'
                      ? 'bg-[#754426]/10 dark:bg-[#754426]/20 border-[#8C5633]/45'
                      : 'bg-white dark:bg-[#140D09] border-[#3D2414]/10 dark:border-[#C4936E]/14'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B100A] dark:text-[#F6E8DA]">
                    <Monitor className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#D4A784] shrink-0" />
                    <span>{copy.pwa.desktopTitle}</span>
                  </div>
                  <ol className="mt-1.5 space-y-1 text-xs text-[#5E4536] dark:text-[#AE9D8F] list-decimal list-inside">
                    <li>{copy.pwa.desktopStep1}</li>
                    <li>{copy.pwa.desktopStep2}</li>
                  </ol>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-5 w-full py-2.5 rounded-2xl bg-[#F4EDE4] dark:bg-[#19100B] hover:bg-[#EAE0D3] dark:hover:bg-[#24160F] border border-[#3D2414]/12 dark:border-[#C4936E]/20 text-xs font-semibold text-[#1B100A] dark:text-[#F6E8DA] cursor-pointer transition-colors"
              >
                {copy.pwa.closeBtn}
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export function OfflineIndicator({ copy }: { copy: StudioCopy }) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 lg:bottom-5 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-2 rounded-full bg-[#3B1E0F] text-[#FAF0E6] border border-[#C4936E]/45 px-4 py-2 text-xs font-semibold shadow-xl whitespace-nowrap"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#E5BB97] shrink-0" />
      <span>{copy.pwa.offlineBadge}</span>
    </div>
  );
}
