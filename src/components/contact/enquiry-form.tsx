"use client";

import { useEffect, useRef, useState, useTransition } from "react";

import { useEnquiry } from "@/components/shared/enquiry-context";
import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { sendEnquiry, type EnquiryResult } from "@/app/(site)/contact/actions";
import {
  enquiryKinds,
  enquiryQuestions,
  type EnquiryQuestion,
} from "@/content";
import { useBoard } from "@/lib/board";
import { isEmail, isPhone } from "@/lib/contact";

type Option = { value: string; label: string };

const questionClass =
  "font-display text-[1.75rem] leading-[1.1] outline-none sm:text-4xl sm:leading-[1.1]";

const errorMessages = {
  contact: "Check your email or phone number. We need it to reply.",
  failed: "That didn’t send. Check your connection, then try again.",
  tooMany:
    "That’s a lot of enquiries from one place. Please try again in an hour.",
};

export const EnquiryForm = () => {
  const { attempt } = useEnquiry();
  return <EnquirySteps key={attempt} />;
};

const EnquirySteps = () => {
  const { answers, choose, goBack, startAgain } = useEnquiry();

  const { name } = useBoard();
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState<keyof typeof errorMessages>();
  const [isSending, startSending] = useTransition();

  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);

  const kind = enquiryKinds.find(({ value }) => value === answers[0]);
  const questions = enquiryQuestions[kind?.value ?? "unsure"];
  const question = kind ? questions[answers.length - 1] : undefined;
  const stepCount = questions.length + 2;
  const isSent = sentTo !== "";

  useEffect(() => {
    if (!shouldFocus.current) return;

    shouldFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
  }, [answers.length, isSent]);

  const handleChoose = (value: string) => {
    shouldFocus.current = true;
    choose(value);
  };

  const handleBack = () => {
    shouldFocus.current = true;
    goBack();
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!kind) return;

    const formData = new FormData(event.currentTarget);
    const contact = String(formData.get("contact") ?? "").trim();

    if (!isEmail(contact) && !isPhone(contact)) {
      setError("contact");
      return;
    }

    const getAnswer = (id: EnquiryQuestion["id"]) =>
      answers[questions.findIndex((item) => item.id === id) + 1];

    startSending(async () => {
      const result = await sendEnquiry({
        kind: kind.value,
        type: getAnswer("type"),
        stage: getAnswer("stage"),
        timing: getAnswer("timing"),
        company: String(formData.get("company") ?? ""),
        website: String(formData.get("website") ?? ""),
        contact,
      }).catch((): EnquiryResult => "failed");

      startSending(() => {
        if (result === "sent") {
          shouldFocus.current = true;
          setSentTo(contact);
        } else {
          setError(result);
        }
      });
    });
  };

  if (isSent) {
    return (
      <div>
        <h2 ref={headingRef} tabIndex={-1} className={questionClass}>
          Got it, thank you.
        </h2>
        <p className="mt-3 text-base sm:text-lg">We’ll reply to {sentTo}.</p>
        <div className="mt-8">
          <Button variant="secondary" onClick={startAgain}>
            Start again
          </Button>
        </div>
      </div>
    );
  }

  const options: Option[] | undefined = !kind
    ? enquiryKinds
    : question?.options.map((option) => ({ value: option, label: option }));

  return (
    <div>
      <p className="font-medium">
        Step {answers.length + 1} of {stepCount}
      </p>
      <div aria-hidden="true" className="mt-3 h-1 overflow-hidden bg-ink/15">
        <div
          className="h-full origin-left bg-petrol transition-transform duration-300"
          style={{ transform: `scaleX(${(answers.length + 1) / stepCount})` }}
        />
      </div>

      <div
        key={answers.length}
        className="mt-6 transition duration-300 sm:mt-8 starting:translate-x-4 starting:opacity-0"
      >
        <h2 ref={headingRef} tabIndex={-1} className={questionClass}>
          {!kind
            ? "What do you need?"
            : (question?.title ?? "Where should we reply?")}
        </h2>

        {options ? (
          <ul className="mt-5 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3">
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => handleChoose(option.value)}
                  className="flex min-h-14 w-full cursor-pointer items-center rounded-[3px] border border-ink-soft bg-field px-4 py-3 text-left text-[1.0625rem] font-medium transition-colors hover:border-petrol hover:bg-petrol hover:text-canvas sm:min-h-16 sm:px-5 sm:text-lg"
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6">
            <label htmlFor="contact" className="font-medium">
              Your email or phone number
            </label>
            <input
              id="contact"
              name="contact"
              type="text"
              required
              maxLength={200}
              autoComplete="email"
              aria-invalid={error === "contact" ? true : undefined}
              aria-describedby={error ? "contact-error" : undefined}
              className={`${fieldClass} h-13`}
            />

            <p
              id="contact-error"
              role="alert"
              className="mt-3 w-fit rounded-[3px] bg-field px-3 py-1 text-alert empty:hidden"
            >
              {error && !isSending && errorMessages[error]}
            </p>

            <label htmlFor="company" className="mt-5 block font-medium">
              Business name <span className="text-ink-soft">(optional)</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              maxLength={100}
              autoComplete="organization"
              defaultValue={name}
              className={`${fieldClass} h-13`}
            />

            <div aria-hidden="true" className="absolute -left-[200vw]">
              <label htmlFor="website">Leave this empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="mt-7">
              <Button type="submit" disabled={isSending}>
                {isSending ? "Sending..." : "Send"}
              </Button>
            </div>
          </form>
        )}
      </div>

      {answers.length > 0 && (
        <button
          type="button"
          onClick={handleBack}
          disabled={isSending}
          className="mt-8 cursor-pointer font-medium underline decoration-2 underline-offset-4 disabled:cursor-wait disabled:opacity-70"
        >
          Back
        </button>
      )}
    </div>
  );
};
