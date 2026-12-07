"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import {
  leadSchema,
  type LeadFormValues,
  type LeadInput,
} from "@/lib/lead-schema";
import { cleanSitePath, isContactPath } from "@/lib/lead-source";
import {
  captureEnquiryFailure,
  captureSecurityCheckTimeout,
  captureSuccessfulEnquiry,
} from "@/lib/contact-analytics";
import {
  TurnstileWidget,
  isTurnstileConfigured,
} from "@/components/legal/TurnstileWidget";

function truncateSource(value: string | undefined, max: number) {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}

function readOriginPath() {
  if (typeof window === "undefined") return undefined;

  const explicitOrigin = cleanSitePath(
    new URLSearchParams(window.location.search).get("source"),
  );
  if (!explicitOrigin || isContactPath(explicitOrigin)) return undefined;
  return explicitOrigin;
}

function getLeadSource(originPath: string | undefined) {
  if (typeof window === "undefined") return {};

  const pagePath = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  return {
    pagePath: truncateSource(pagePath, 240),
    pageTitle: truncateSource(document.title, 160),
    originPath: truncateSource(originPath, 240),
    referrer: truncateSource(document.referrer, 500),
  };
}

/**
 * Contact form (M6). Posts to /api/lead → Resend (notification email)
 * with IP rate-limit + optional Cloudflare Turnstile challenge.
 *
 * Surfaces three distinct error states to the user:
 *   - field validation (inline, per-field)
 *   - rate-limit (429), "you've sent several recently"
 *   - generic failure, "call/email us instead"
 */
export function ContactForm() {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState<LeadInput | null>(null);
  const [submitError, setSubmitError] = useState<
    null | "rate-limit" | "challenge" | "generic"
  >(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [turnstileLoadError, setTurnstileLoadError] = useState(false);
  const [originPath, setOriginPath] = useState<string | undefined>(undefined);
  const turnstileRequired = isTurnstileConfigured();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues, unknown, LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
      source: {},
      website: "",
    },
    mode: "onTouched",
  });

  const handleToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
    if (token) setTurnstileLoadError(false);
  }, []);

  useEffect(() => {
    // The source path is read from browser location after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOriginPath(readOriginPath());
  }, []);

  useEffect(() => {
    if (!turnstileRequired || turnstileToken || turnstileLoadError) return;
    const timeout = window.setTimeout(() => {
      setTurnstileLoadError(true);
      captureSecurityCheckTimeout(originPath);
    }, 12000);
    return () => window.clearTimeout(timeout);
  }, [
    originPath,
    turnstileLoadError,
    turnstileRequired,
    turnstileToken,
  ]);

  const onSubmit = async (data: LeadInput) => {
    setSubmitError(null);
    if (turnstileRequired && !turnstileToken) {
      setSubmitError("challenge");
      captureEnquiryFailure("challenge", originPath);
      return;
    }
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: getLeadSource(originPath),
          turnstileToken,
        }),
      });

      if (r.ok) {
        captureSuccessfulEnquiry(originPath);
        setSubmitted(data);
        return;
      }
      if (r.status === 429) {
        setSubmitError("rate-limit");
        captureEnquiryFailure("rate_limit", originPath);
        return;
      }
      if (r.status === 400) {
        setSubmitError("challenge");
        captureEnquiryFailure("challenge", originPath);
        setTurnstileToken(null);
        setTurnstileKey((k) => k + 1);
        return;
      }
      setSubmitError("generic");
      captureEnquiryFailure("generic", originPath);
    } catch {
      setSubmitError("generic");
      captureEnquiryFailure("generic", originPath);
    }
  };

  const errorMessage =
    submitError === "rate-limit"
      ? t("errors.rateLimit")
      : submitError === "challenge"
        ? t("errors.challenge")
        : submitError === "generic"
          ? t("errors.generic")
          : null;

  return (
    <section className="contact" id="contact">
      <div className="contact-intro">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h2>{t("heading")}</h2>
        <p>{t("lede")}</p>
      </div>
      <div>
        {submitted ? (
          <div className="form-success" role="status">
            <span className="ok" aria-hidden="true">
              ✓
            </span>
            <div>
              <p className="form-success-title">{t("success.title")}</p>
              <p>{t("success.body")}</p>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit, () => {
              captureEnquiryFailure("validation", originPath);
            })}
            noValidate
          >
            {/* Honeypot, invisible to humans, dropped by the API. */}
            <div className="honeypot" aria-hidden="true">
              <label>
                Website
                <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
              </label>
            </div>

            <div className="field-row">
              <div className={"field" + (errors.name ? " has-error" : "")}>
                <label htmlFor="f-name">{t("fields.name")}</label>
                <input
                  id="f-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t("fields.namePh")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "f-name-err" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="f-name-err" className="field-err">
                    {t("validation.name")}
                  </p>
                )}
              </div>
              <div className={"field" + (errors.phone ? " has-error" : "")}>
                <label htmlFor="f-phone">{t("fields.phone")}</label>
                <input
                  id="f-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={t("fields.phonePh")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "f-phone-err" : undefined}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p id="f-phone-err" className="field-err">
                    {t("validation.phone")}
                  </p>
                )}
              </div>
            </div>

            <div className={"field" + (errors.email ? " has-error" : "")}>
              <label htmlFor="f-email">{t("fields.email")}</label>
              <input
                id="f-email"
                type="email"
                autoComplete="email"
                placeholder={t("fields.emailPh")}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "f-email-err" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="f-email-err" className="field-err">
                  {t("validation.email")}
                </p>
              )}
            </div>

            <div className={"field" + (errors.message ? " has-error" : "")}>
              <label htmlFor="f-message">{t("fields.message")}</label>
              <textarea
                id="f-message"
                rows={3}
                placeholder={t("fields.messagePh")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "f-message-err" : undefined}
                {...register("message")}
              />
              {errors.message && (
                <p id="f-message-err" className="field-err">
                  {t("validation.message")}
                </p>
              )}
            </div>

            {/* Turnstile, renders nothing if site key isn't configured. */}
            {turnstileRequired && (
              <div className="turnstile-row">
                <TurnstileWidget
                  key={turnstileKey}
                  action="contact"
                  label={t("securityLabel")}
                  onToken={handleToken}
                  onError={() => {
                    setTurnstileLoadError(true);
                    setTurnstileToken(null);
                    captureEnquiryFailure("challenge", originPath);
                  }}
                />
                {turnstileRequired && !turnstileToken && !turnstileLoadError && (
                  <p className="turnstile-hint" aria-live="polite">
                    {t("security")}
                  </p>
                )}
                {turnstileLoadError && (
                  <p className="field-err" role="alert">
                    {t("errors.challenge")}
                  </p>
                )}
              </div>
            )}

            <div className="form-foot">
              <button
                className="btn-submit"
                type="submit"
                disabled={
                  isSubmitting ||
                  (turnstileRequired && !turnstileToken) ||
                  turnstileLoadError
                }
              >
                {t("submit")} <span aria-hidden="true">→</span>
              </button>
              <div className="form-disclaim">{t("disclaim")}</div>
            </div>

            {errorMessage && (
              <p className="field-err" role="alert" style={{ marginTop: 16 }}>
                {errorMessage}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
