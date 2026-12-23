import React, { useEffect, useRef, useState } from 'react';

const TAWK_SCRIPT_ID = 'tawk-to-embed-script';
const TAWK_SCRIPT_SRC = 'https://embed.tawk.to/6af8eafc97bfb43c562fdf44/1k7e5br8i';
const DESKTOP_TABLET_MEDIA_QUERY = '(min-width: 768px)';

interface TawkAPI {
  onLoad?: () => void;
  onChatMaximized?: () => void;
  onChatMinimized?: () => void;
  onChatHidden?: () => void;
  hideWidget?: () => void;
  showWidget?: () => void;
  maximize?: () => void;
  minimize?: () => void;
  isChatMaximized?: () => boolean;
}

declare global {
  interface Window {
    Tawk_API?: TawkAPI;
    Tawk_LoadStart?: Date;
  }
}

export function TawkToChat() {
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(DESKTOP_TABLET_MEDIA_QUERY).matches;
  });
  const [isChatOpen, setIsChatOpen] = useState(false);
  const pendingOpenRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_TABLET_MEDIA_QUERY);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      setIsDesktopOrTablet(event.matches);
    };

    setIsDesktopOrTablet(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_TABLET_MEDIA_QUERY);

    if (!isDesktopOrTablet) {
      pendingOpenRef.current = false;
      setIsChatOpen(false);
      if (window.Tawk_API) {
        window.Tawk_API.minimize?.();
        window.Tawk_API.hideWidget?.();
      }
      return;
    }

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = window.Tawk_LoadStart || new Date();

    const api = window.Tawk_API;

    api.onLoad = () => {
      if (!mediaQuery.matches) {
        api.hideWidget?.();
        return;
      }

      if (pendingOpenRef.current) {
        pendingOpenRef.current = false;
        api.showWidget?.();
        api.maximize?.();
        setIsChatOpen(true);
      } else {
        api.hideWidget?.();
        setIsChatOpen(false);
      }
    };

    api.onChatMaximized = () => {
      if (!mediaQuery.matches) {
        api.minimize?.();
        api.hideWidget?.();
        return;
      }
      setIsChatOpen(true);
    };

    api.onChatMinimized = () => {
      setIsChatOpen(false);
      api.hideWidget?.();
    };

    api.onChatHidden = () => {
      setIsChatOpen(false);
      api.hideWidget?.();
    };

    const existingScript = document.getElementById(TAWK_SCRIPT_ID);
    if (!existingScript) {
      const s1 = document.createElement('script');
      const s0 = document.getElementsByTagName('script')[0];
      s1.id = TAWK_SCRIPT_ID;
      s1.async = true;
      s1.src = TAWK_SCRIPT_SRC;
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin', '*');
      if (s0 && s0.parentNode) {
        s0.parentNode.insertBefore(s1, s0);
      } else {
        document.head.appendChild(s1);
      }
    } else if (api.isChatMaximized?.()) {
      setIsChatOpen(true);
    } else {
      api.hideWidget?.();
    }
  }, [isDesktopOrTablet]);

  const handleOpenChat = () => {
    const api = window.Tawk_API;
    if (api?.maximize && api?.showWidget) {
      api.showWidget();
      api.maximize();
      setIsChatOpen(true);
    } else {
      pendingOpenRef.current = true;
    }
  };

  if (!isDesktopOrTablet || isChatOpen) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleOpenChat}
      aria-label="Abrir chat de Lingo Code"
      className="hidden md:inline-flex fixed bottom-6 right-6 z-50 w-16 h-16 p-2 items-center justify-center rounded-full bg-[#FFF5E5] border-[3px] border-[#071C2C] shadow-[5px_5px_0_#FF5500] hover:shadow-[7px_7px_0_#FFC107] transition-all duration-200 cursor-pointer animate-chat-bounce hover:animate-none hover:scale-105 active:scale-95 motion-reduce:animate-none"
    >
      <img
        src="/assets/aistudio/fav_icon_f3eae283.png"
        alt="Lingo Code"
        className="w-full h-full object-contain select-none pointer-events-none"
      />
    </button>
  );
}
