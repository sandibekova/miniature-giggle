import { Mail, Send, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="reveal mb-12 text-center sm:mb-16">
          <p
            aria-hidden="true"
            className="mx-auto mb-3 h-px w-16 bg-gradient-to-r from-transparent via-fuchsia-400 to-transparent"
          />
          <h2 className="text-glow text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-violet-300/85 sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="reveal grid gap-4 sm:grid-cols-2">
          <a
            href="https://t.me/saidainurheart"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel group flex items-center gap-4 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:border-fuchsia-400/50 hover:shadow-[0_0_36px_-8px_rgba(168,85,247,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500/30 to-violet-500/30 text-sky-200">
              <Send size={22} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium uppercase tracking-[0.16em] text-violet-300/80">
                {t.contact.telegramLabel}
              </span>
              <span className="block truncate text-sm font-bold text-white sm:text-base">
                @saidainurheart
              </span>
            </span>
          </a>

          <a
            href="mailto:s_sandibekova@kbtu.kz"
            className="glass-panel group flex items-center gap-4 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:border-fuchsia-400/50 hover:shadow-[0_0_36px_-8px_rgba(168,85,247,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-500/30 to-violet-500/30 text-fuchsia-200">
              <Mail size={22} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium uppercase tracking-[0.16em] text-violet-300/80">
                {t.contact.emailLabel}
              </span>
              <span className="block truncate text-sm font-bold text-white sm:text-base">
                s_sandibekova@kbtu.kz
              </span>
            </span>
          </a>
        </div>

        <p className="reveal mt-8 flex items-start gap-2.5 rounded-2xl border border-violet-400/20 bg-violet-500/5 px-5 py-4 text-xs leading-relaxed text-violet-300/80">
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-fuchsia-300" aria-hidden="true" />
          {t.contact.privacy}
        </p>

        <footer className="mt-16 border-t border-violet-500/15 pt-8 text-center text-xs text-violet-400/70">
          {t.contact.footer}
        </footer>
      </div>
    </section>
  );
}
