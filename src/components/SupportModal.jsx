import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import QRCode from "qrcode";
import { Coffee, Copy, Check, X } from "lucide-react";
import { buildPixPayload } from "../utils/pix";
import { SUPPORT_PIX, SUPPORT_AMOUNTS } from "../config/support";
import { useCopy } from "../hooks/useCopy";
import { closeSupport } from "./support";

export default function SupportModal() {
  const { t, i18n } = useTranslation();
  const { copy, copied } = useCopy();
  const closeRef = useRef(null);
  const [amount, setAmount] = useState(SUPPORT_AMOUNTS[0]);
  const [qr, setQr] = useState("");

  const payload = useMemo(
    () => buildPixPayload({ ...SUPPORT_PIX, amount: amount ?? "" }),
    [amount],
  );
  const currency = useMemo(
    () => new Intl.NumberFormat(i18n.language === "en" ? "en-US" : "pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    }),
    [i18n.language],
  );

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(payload, {
      width: 360,
      margin: 2,
      color: { dark: "#1E003E", light: "#FFFFFF" },
    })
      .then((url) => !cancelled && setQr(url))
      .catch(() => !cancelled && setQr(""));
    return () => {
      cancelled = true;
    };
  }, [payload]);

  // Foco no botão fechar, Esc fecha e o foco volta para quem abriu.
  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && closeSupport();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[150] grid place-items-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={closeSupport}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="support-title"
        onClick={(e) => e.stopPropagation()}
        className="support-modal toast-in relative w-full max-w-sm max-h-full overflow-y-auto custom-scrollbar rounded-2xl p-6 text-default text-center shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={closeSupport}
          aria-label={t("Fechar")}
          className="absolute top-3 right-3 p-1.5 rounded-lg opacity-70 hover:opacity-100 hover:bg-white/10 cursor-pointer"
        >
          <X size={18} />
        </button>

        <span className="mx-auto mb-3 grid place-items-center w-12 h-12 rounded-full bg-orange-400/15 text-orange-400">
          <Coffee size={24} aria-hidden />
        </span>
        <h2 id="support-title" className="text-xl font-bold mb-2">
          {t("ApoioTitulo")}
        </h2>
        <p className="text-sm opacity-75 leading-relaxed mb-5">{t("ApoioTexto")}</p>

        <div role="radiogroup" aria-label={t("PixValor")} className="flex flex-wrap justify-center gap-2 mb-5">
          {SUPPORT_AMOUNTS.map((value) => (
            <button
              key={value ?? "free"}
              type="button"
              role="radio"
              aria-checked={amount === value}
              onClick={() => setAmount(value)}
              className={`chip ${amount === value ? "chip-active" : ""}`}
            >
              {value == null ? t("ApoioOutroValor") : currency.format(value)}
            </button>
          ))}
        </div>

        <div className="mx-auto mb-4 w-52 h-52 p-2 bg-white rounded-xl">
          {qr && <img src={qr} alt={t("GeradorPix")} className="w-full h-full" />}
        </div>

        <button
          type="button"
          onClick={() => copy(payload, t("Copiado"))}
          className="default-button w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {t("ApoioCopiar")}
        </button>
        <p className="text-xs opacity-60 mt-3">
          {amount == null ? t("ApoioDicaLivre") : t("ApoioDica")}
        </p>
      </div>
    </div>
  );
}
