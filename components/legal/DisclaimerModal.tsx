"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useModalFocus } from "@/lib/use-modal-focus";
import { Mark } from "@/components/brand/Mark";

const STORAGE_KEY = "gs-bci-ack-v1";

/**
 * BCI compliance: first-visit overlay that blocks the site until the user
 * clicks "I Agree". Choice is persisted in localStorage under
 * `gs-bci-ack-v1` (build-prompt §7).
 *
 * Click-outside and Escape do NOT dismiss the modal, the user must choose.
 */
export function DisclaimerModal() {
  const t = useTranslations("disclaimer");
  const [open, setOpen] = useState(false);
  const lastFocus = useRef<Element | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useModalFocus(dialogRef, open);
  const agreeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let acked = false;
    try {
      acked = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // localStorage unavailable, show the modal (fail closed).
      acked = false;
    }
    if (!acked) {
      lastFocus.current = document.activeElement;
      // This state is intentionally initialized after hydration because it depends on localStorage.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(true);
    }
  }, []);

  const onAgree = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Persistence failed; still close the modal for this session.
    }
    setOpen(false);
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
  };

  const onExit = () => {
    window.location.href = "https://www.google.com";
  };

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => event.preventDefault()}
      className="modal-scrim open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disc-title"
      aria-describedby="disc-body"
    >
      <div className="modal">
        <Mark className="modal-mark" />
        <span className="eyebrow">{t("noticeEyebrow")}</span>
        <h2 id="disc-title">{t("heading")}</h2>
        <div id="disc-body">
          <p>{t("body1")}</p>
          <p>{t("body2")}</p>
        </div>
        <div className="modal-foot">
          <button type="button" className="modal-btn secondary" onClick={onExit}>
            {t("exit")}
          </button>
          <button
            type="button"
            ref={agreeRef}
            data-initial-focus
            className="modal-btn primary"
            onClick={onAgree}
          >
            {t("agree")}
          </button>
        </div>
      </div>
    </dialog>
  );
}
