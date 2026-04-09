import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type RefObject,
} from 'react';
import { audiences, officialDetails } from './content';

type InquiryFormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  canMeetAtAsuGsv: '' | 'yes' | 'no';
};

type FormStatus = {
  type: 'idle' | 'success' | 'error';
  message: string;
};

const emptyForm: InquiryFormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  canMeetAtAsuGsv: '',
};

const INTRO_SEQUENCE_DURATION_MS = 1850;
const SELECTOR_STAGE_DELAY_MS = 480;
const STAGE_EASE = [0.22, 1, 0.36, 1] as const;
const DEFAULT_INTRO_EXIT = {
  scale: 0.52,
  x: 0,
  y: -220,
};

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="icon-arrow"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="icon-chevron"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path d="m5 7 5 5 5-5" />
    </svg>
  );
}

function IntroOverlay({
  brandRef,
  exitMotion,
}: {
  brandRef: RefObject<HTMLDivElement | null>;
  exitMotion: typeof DEFAULT_INTRO_EXIT;
}) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ opacity: 1, y: 0 }}
      className="intro-overlay"
      exit={{ opacity: 1, y: 0 }}
      initial={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        animate={{ scale: 1, y: 0 }}
        className="intro-brand-stage"
        exit={{
          scale: exitMotion.scale,
          x: exitMotion.x,
          y: exitMotion.y,
        }}
        initial={{ scale: 1, y: 44 }}
        ref={brandRef}
        transition={{
          duration: 0.96,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <div className="intro-brand-stack">
          <motion.img
            alt=""
            animate={{ opacity: 1 }}
            className="intro-logo-plain"
            height={241}
            initial={{ opacity: 1 }}
            src="/intro-logo-plain.png"
            width={1553}
          />

          <motion.div
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            className="intro-stroke-reveal"
            initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 }}
            transition={{
              delay: 0.55,
              duration: 0.58,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              alt=""
              className="intro-stroke-image"
              height={108}
              src="/intro-stroke.png"
              width={1493}
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const initialIntroVisible =
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [formData, setFormData] = useState<InquiryFormState>(emptyForm);
  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAudienceId, setSelectedAudienceId] = useState(
    audiences.find((audience) => audience.id === 'general')?.id ??
      audiences[0].id,
  );
  const [isAudienceMenuOpen, setIsAudienceMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(initialIntroVisible);
  const [isIntroSettled, setIsIntroSettled] = useState(!initialIntroVisible);
  const [showSelectorStage, setShowSelectorStage] = useState(!initialIntroVisible);
  const [isFormStage, setIsFormStage] = useState(false);
  const [introExitMotion, setIntroExitMotion] = useState(DEFAULT_INTRO_EXIT);
  const introBrandRef = useRef<HTMLDivElement | null>(null);
  const shellLogoRef = useRef<HTMLImageElement | null>(null);
  const audienceMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'LaunchEd | Inquiry';
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowIntro(false);
      setIsIntroSettled(true);
      setShowSelectorStage(true);
      return;
    }

    if (!showIntro) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const introRect = introBrandRef.current?.getBoundingClientRect();
      const targetRect = shellLogoRef.current?.getBoundingClientRect();

      if (introRect && targetRect) {
        const introCenterX = introRect.left + introRect.width / 2;
        const introCenterY = introRect.top + introRect.height / 2;
        const targetCenterX = targetRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top + targetRect.height / 2;

        setIntroExitMotion({
          scale: targetRect.width / introRect.width,
          x: targetCenterX - introCenterX,
          y: targetCenterY - introCenterY,
        });
      } else {
        setIntroExitMotion(DEFAULT_INTRO_EXIT);
      }

      setShowIntro(false);
    }, INTRO_SEQUENCE_DURATION_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [prefersReducedMotion, showIntro]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowSelectorStage(true);
      return;
    }

    if (!isIntroSettled) {
      setShowSelectorStage(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShowSelectorStage(true);
    }, SELECTOR_STAGE_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isIntroSettled, prefersReducedMotion]);

  useEffect(() => {
    if (!isAudienceMenuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!audienceMenuRef.current?.contains(event.target as Node)) {
        setIsAudienceMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAudienceMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAudienceMenuOpen]);

  const activeAudience = useMemo(
    () =>
      audiences.find((audience) => audience.id === selectedAudienceId) ??
      audiences[0],
    [selectedAudienceId],
  );
  const isInteractiveStage = showSelectorStage || isFormStage;

  const contactDetail =
    officialDetails.find((detail) => detail.label === 'Official contact') ??
    officialDetails[0];

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleAudienceSelect = (audienceId: string) => {
    setSelectedAudienceId(audienceId);
    setFormStatus({ type: 'idle', message: '' });
    setIsAudienceMenuOpen(false);
    setIsFormStage(true);
  };

  const handleAudienceMenuSelect = (audienceId: string) => {
    setSelectedAudienceId(audienceId);
    setFormStatus({ type: 'idle', message: '' });
    setIsAudienceMenuOpen(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: 'idle', message: '' });

    const payload = {
      ...formData,
      interest: activeAudience.label,
      canMeetAtAsuGsv: formData.canMeetAtAsuGsv === 'yes',
      source: 'LaunchEd website',
    };

    const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim();

    try {
      if (!endpoint) {
        await new Promise((resolve) => {
          window.setTimeout(resolve, 800);
        });

        setFormStatus({
          type: 'success',
          message:
            'Preview mode captured your inquiry locally. We can wire the backend next.',
        });
      } else {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
        const responseBody = (await response.json().catch(() => null)) as
          | {
              error?: string;
            }
          | null;

        if (!response.ok) {
          throw new Error(
            responseBody?.error ?? 'Unable to submit your request right now.',
          );
        }

        setFormStatus({
          type: 'success',
          message: 'Thanks. We will be in touch.',
        });
      }

      setFormData(emptyForm);
    } catch (error) {
      setFormStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong while sending your inquiry.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to inquiry form
      </a>

      <motion.main
        animate={{
          scale: 1,
          y: 0,
        }}
        className="single-page"
        id="main-content"
        initial={false}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.78,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <section aria-labelledby="contact-form-title" className="form-shell">
          <AnimatePresence
            onExitComplete={() => {
              setIsIntroSettled(true);
            }}
          >
            {showIntro ? (
              <IntroOverlay
                brandRef={introBrandRef}
                exitMotion={introExitMotion}
              />
            ) : null}
          </AnimatePresence>

          <motion.div
            animate={{
              opacity: isIntroSettled ? 1 : 0,
              scale: isInteractiveStage ? 0.95 : 1,
              y: isInteractiveStage ? -18 : 0,
            }}
            className="shell-logo-wrap"
            initial={false}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              alt="LaunchEd"
              className="shell-logo"
              height={432}
              ref={shellLogoRef}
              src="/launched-logo.png"
              width={1642}
            />
          </motion.div>

          <motion.div
            animate={{
              clipPath: isIntroSettled
                ? 'inset(0% 0% 0% 0%)'
                : 'inset(100% 0% 0% 0%)',
              y: 0,
            }}
            className={`shell-content ${isInteractiveStage ? 'is-interactive' : 'is-landing'}`}
            initial={false}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.68,
              ease: STAGE_EASE,
            }}
          >
            <AnimatePresence initial={false} mode="wait">
              {isIntroSettled && showSelectorStage && !isFormStage ? (
                <motion.section
                  animate={{ filter: 'blur(0px)', opacity: 1, scale: 1 }}
                  className="audience-flow"
                  exit={{ filter: 'blur(8px)', opacity: 0, scale: 0.986 }}
                  initial={{ filter: 'blur(8px)', opacity: 0, scale: 0.986 }}
                  key="selector-stage"
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.38,
                    ease: STAGE_EASE,
                  }}
                >
                  <p className="audience-prompt">Which sounds like you?</p>

                  <nav aria-label="Choose your audience" className="audience-nav">
                    <div className="audience-tabs">
                      {audiences.map((audience) => {
                        const isActive = audience.id === selectedAudienceId;

                        return (
                          <button
                            aria-pressed={isActive}
                            className={`audience-tab ${isActive ? 'is-active' : ''}`}
                            key={audience.id}
                            onClick={() => {
                              handleAudienceSelect(audience.id);
                            }}
                            type="button"
                          >
                            {audience.label}
                          </button>
                        );
                      })}
                    </div>
                  </nav>
                </motion.section>
              ) : null}

              {isIntroSettled && isFormStage ? (
                <motion.section
                  animate={{
                    clipPath: 'inset(0% 0% 0% 0% round 0.8rem)',
                    filter: 'blur(0px)',
                    opacity: 1,
                    scale: 1,
                  }}
                  className="inquiry-panel"
                  exit={{
                    clipPath: 'inset(0% 0% 10% 0% round 0.8rem)',
                    filter: 'blur(8px)',
                    opacity: 0,
                    scale: 0.992,
                  }}
                  initial={{
                    clipPath: 'inset(0% 0% 12% 0% round 0.8rem)',
                    filter: 'blur(8px)',
                    opacity: 0,
                    scale: 0.988,
                  }}
                  key="form-stage"
                  style={{ originX: 0.5, originY: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.44,
                    ease: STAGE_EASE,
                  }}
                >
                  <div className="inquiry-panel-top">
                    <p className="eyebrow">Contact us</p>

                    <div
                      className={`audience-switch-wrap ${isAudienceMenuOpen ? 'is-open' : ''}`}
                      ref={audienceMenuRef}
                    >
                      <button
                        aria-controls="audience-menu"
                        aria-expanded={isAudienceMenuOpen}
                        aria-haspopup="menu"
                        className="audience-switch"
                        onClick={() => {
                          setIsAudienceMenuOpen((current) => !current);
                        }}
                        type="button"
                      >
                        <span className="audience-switch-label">
                          <AnimatePresence initial={false} mode="wait">
                            <motion.span
                              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                              exit={{ filter: 'blur(4px)', opacity: 0, y: -5 }}
                              initial={{ filter: 'blur(4px)', opacity: 0, y: 5 }}
                              key={activeAudience.id}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.22,
                                ease: STAGE_EASE,
                              }}
                            >
                              {activeAudience.label}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                        <ChevronDownIcon />
                      </button>

                      <AnimatePresence>
                        {isAudienceMenuOpen ? (
                          <motion.div
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className="audience-menu"
                            exit={{ opacity: 0, scale: 0.985, y: -6 }}
                            id="audience-menu"
                            initial={{ opacity: 0, scale: 0.985, y: -4 }}
                            role="menu"
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.18,
                              ease: STAGE_EASE,
                            }}
                          >
                            {audiences.map((audience) => {
                              const isActive = audience.id === selectedAudienceId;

                              return (
                                <button
                                  aria-checked={isActive}
                                  className={`audience-menu-option ${isActive ? 'is-active' : ''}`}
                                  key={audience.id}
                                  onClick={() => {
                                    handleAudienceMenuSelect(audience.id);
                                  }}
                                  role="menuitemradio"
                                  type="button"
                                >
                                  {audience.label}
                                </button>
                              );
                            })}
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>

                  <AnimatePresence initial={false} mode="wait">
                    <motion.div
                      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                      className="inquiry-panel-body"
                      exit={{ filter: 'blur(6px)', opacity: 0, y: -6 }}
                      initial={{ filter: 'blur(6px)', opacity: 0, y: 8 }}
                      key={activeAudience.id}
                      transition={{
                        delay: prefersReducedMotion ? 0 : 0.04,
                        duration: prefersReducedMotion ? 0 : 0.26,
                        ease: STAGE_EASE,
                      }}
                    >
                    <div className="inquiry-header">
                      <h1 id="contact-form-title">
                        Let&apos;s push education forward.
                      </h1>
                      <p className="inquiry-copy">
                        For official inquiries, email{' '}
                        <a
                          className="inline-link"
                          href={
                            contactDetail.href ?? 'mailto:contact@launchedgroup.com'
                          }
                        >
                          {contactDetail.value}
                        </a>
                        .
                      </p>
                      <p className="inquiry-helper">
                        A few clear details are enough. We&apos;ll take it from
                        there.
                      </p>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                      <div className="contact-form-grid">
                        <label className="field">
                          <span>Full name</span>
                          <input
                            autoComplete="name"
                            name="name"
                            onChange={handleInputChange}
                            placeholder="Your full name"
                            required
                            type="text"
                            value={formData.name}
                          />
                        </label>

                        <label className="field">
                          <span>Work email</span>
                          <input
                            autoComplete="email"
                            name="email"
                            onChange={handleInputChange}
                            placeholder="you@company.com"
                            required
                            type="email"
                            value={formData.email}
                          />
                        </label>

                        <label className="field">
                          <span>Phone</span>
                          <input
                            autoComplete="tel"
                            inputMode="tel"
                            name="phone"
                            onChange={handleInputChange}
                            placeholder="(555) 555-5555"
                            required
                            type="tel"
                            value={formData.phone}
                          />
                        </label>

                        <label className="field">
                          <span>Organization</span>
                          <input
                            autoComplete="organization"
                            name="company"
                            onChange={handleInputChange}
                            placeholder="Company or organization"
                            required
                            type="text"
                            value={formData.company}
                          />
                        </label>
                      </div>

                      <div className="form-footer">
                        <fieldset className="field-group">
                          <legend>Can we meet at ASU+GSV?</legend>
                          <div className="binary-options">
                            <label className="binary-option">
                              <input
                                checked={formData.canMeetAtAsuGsv === 'yes'}
                                name="canMeetAtAsuGsv"
                                onChange={handleInputChange}
                                required
                                type="radio"
                                value="yes"
                              />
                              <span>Yes</span>
                            </label>

                            <label className="binary-option">
                              <input
                                checked={formData.canMeetAtAsuGsv === 'no'}
                                name="canMeetAtAsuGsv"
                                onChange={handleInputChange}
                                required
                                type="radio"
                                value="no"
                              />
                              <span>No</span>
                            </label>
                          </div>
                        </fieldset>

                        <button
                          aria-disabled={isSubmitting}
                          className="primary-action submit-action"
                          type="submit"
                        >
                          {isSubmitting ? 'Sending...' : 'Submit inquiry'}
                          <ArrowRightIcon />
                        </button>
                      </div>

                      {formStatus.message ? (
                        <p
                          aria-live="polite"
                          className={`form-status ${
                            formStatus.type === 'success'
                              ? 'is-success'
                              : 'is-error'
                          }`}
                        >
                          {formStatus.message}
                        </p>
                      ) : null}
                    </form>
                    </motion.div>
                  </AnimatePresence>
                </motion.section>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </section>
      </motion.main>
    </div>
  );
}
