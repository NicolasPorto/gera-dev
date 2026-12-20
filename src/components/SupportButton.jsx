import { lazy, Suspense, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { Coffee } from "lucide-react";
import { openSupport, subscribeSupport, isSupportOpen } from "./support";

// O modal (e a lib de QR Code) só é baixado quando alguém clica.
const SupportModal = lazy(() => import("./SupportModal.jsx"));

/** Monta o modal quando aberto. Fica uma única vez no App. */
export function SupportHost() {
  const open = useSyncExternalStore(subscribeSupport, isSupportOpen, () => false);
  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <SupportModal />
    </Suspense>
  );
}

/** Link discreto para o rodapé. */
export function SupportLink() {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={() => openSupport("footer")}
      className="inline-flex items-center gap-1 hover:opacity-100 hover:underline transition-opacity cursor-pointer"
    >
      <Coffee size={12} aria-hidden />
      {t("ApoiarCafe")}
    </button>
  );
}

/** Destaque no topo da Home. */
export function SupportPill() {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={() => openSupport("home")}
      className="support-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer"
    >
      <Coffee size={16} aria-hidden />
      {t("ApoioPill")}
    </button>
  );
}

/** Chamada no fim de cada ferramenta. */
export function SupportCallout() {
  const { t } = useTranslation();
  return (
    <aside className="support-callout w-full max-w-3xl mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-4 rounded-xl text-default text-center sm:text-left">
      <span className="grid place-items-center w-10 h-10 rounded-full bg-orange-400/15 text-orange-400 shrink-0">
        <Coffee size={20} aria-hidden />
      </span>
      <p className="flex-1 text-sm opacity-80">{t("ApoioChamada")}</p>
      <button
        type="button"
        onClick={() => openSupport("tool")}
        className="default-button shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
      >
        <Coffee size={16} aria-hidden />
        {t("ApoiarCafe")}
      </button>
    </aside>
  );
}
