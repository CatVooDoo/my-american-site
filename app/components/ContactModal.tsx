"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

const TELEGRAM_BOT_TOKEN = "8018619218:AAGTz6RR2bQ4Fd5a3D-uSX6MVKXARDxLfz4";
const TELEGRAM_CHAT_ID = "1642658562";

type ContactModalContextValue = {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(
  null,
);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal must be used within ContactModalProvider");
  }
  return ctx;
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <ContactModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {isOpen && <ContactModalDialog onClose={closeModal} />}
    </ContactModalContext.Provider>
  );
}

export function OpenContactModalButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openModal } = useContactModal();

  return (
    <button type="button" onClick={openModal} className={className}>
      {children}
    </button>
  );
}

function ContactModalDialog({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail) {
      setStatus("error");
      setErrorText("Please fill in your name and email address.");
      return;
    }

    setStatus("submitting");
    setErrorText("");

    const lines = [
      "New request from richcorp",
      "",
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
    ];
    if (trimmedMessage) {
      lines.push(`Message: ${trimmedMessage}`);
    }

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: lines.join("\n"),
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText("Failed to send your request. Please try again.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 dark:bg-black/80 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-black/[.08] bg-white p-7 text-zinc-950 shadow-xl dark:border-white/[.12] dark:bg-zinc-950 dark:text-zinc-50 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2
              id="contact-modal-title"
              className="text-2xl font-bold tracking-tight text-black dark:text-white sm:text-3xl"
            >
              Book a Free 15-Min Call
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base">
              Tell us a bit about your project and we will follow up by email
              with available times.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-transparent text-zinc-500 transition-colors hover:border-black/[.08] hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:border-white/[.12] dark:hover:bg-zinc-900 dark:hover:text-white"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        {status === "success" ? (
          <div className="mt-8">
            <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-6 dark:border-white/[.12] dark:bg-zinc-900/70">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-base font-semibold text-black dark:text-white">
                    Request sent
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    Thanks for reaching out. We will reply to your email
                    shortly.
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Johnson"
                  className="mt-2 h-12 w-full rounded-lg border border-black/[.12] bg-zinc-50/70 px-4 text-base text-black transition-colors placeholder:text-zinc-400 focus:border-black focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/5 dark:border-white/[.14] dark:bg-zinc-900/60 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:bg-black dark:focus:ring-white/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-2 h-12 w-full rounded-lg border border-black/[.12] bg-zinc-50/70 px-4 text-base text-black transition-colors placeholder:text-zinc-400 focus:border-black focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/5 dark:border-white/[.14] dark:bg-zinc-900/60 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:bg-black dark:focus:ring-white/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
              >
                Project details
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your website, automation goals, or timeline..."
                className="mt-2 w-full resize-none rounded-lg border border-black/[.12] bg-zinc-50/70 p-4 text-base leading-6 text-black transition-colors placeholder:text-zinc-400 focus:border-black focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/5 dark:border-white/[.14] dark:bg-zinc-900/60 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white dark:focus:bg-black dark:focus:ring-white/10"
              />
            </div>

            {status === "error" && errorText && (
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                {errorText}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 border-t border-black/[.06] pt-6 dark:border-white/[.08] sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Direct reply within 24 hours · No spam
              </p>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-black/[.12] bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/[.14] dark:bg-black dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-black px-7 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                  {status === "submitting" ? "Sending..." : "Send Request"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
