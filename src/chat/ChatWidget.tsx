import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { CHAT_PUBLIC } from "./config";

// The panel (and its code) is only downloaded once the visitor opens the chat.
const ChatPanel = lazy(() => import("./ChatPanel"));

/** A problem inside the chat must never take the whole website down: close the chat instead. */
class ChatBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export const ChatWidget = () => {
  const { t } = useLang();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);

  // Decided on the client only, so the pre-rendered HTML is identical for everyone.
  useEffect(() => {
    setEnabled(CHAT_PUBLIC || new URLSearchParams(window.location.search).get("chat") === "1");
  }, []);

  if (!enabled) return null;

  return (
    <>
      {open ? (
        <ChatBoundary onFail={() => setOpen(false)}>
          <Suspense fallback={null}>
            <ChatPanel onClose={() => setOpen(false)} />
          </Suspense>
        </ChatBoundary>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.chat.open}
          className="fixed bottom-4 right-4 z-50 flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-primary px-3.5 sm:px-5 text-sm font-medium text-primary-foreground shadow-lg transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">{t.chat.open}</span>
        </button>
      )}
    </>
  );
};
