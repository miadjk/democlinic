'use client';

import { useId, useRef } from 'react';
import { buttonBase } from './ui';

/** "Privacy Policy" text button that opens a short demo notice in a native dialog. */
export default function PrivacyPolicy({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className={`rounded font-medium text-primary underline underline-offset-4 hover:text-primary-hover ${className}`}
      >
        Privacy Policy
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2.5rem)] max-w-lg rounded-panel bg-surface p-0 text-left text-ink shadow-lift backdrop:bg-ink/50"
      >
        <div className="p-6 sm:p-8">
          <h2 id={titleId} className="text-2xl">
            Privacy Policy (demo)
          </h2>
          <p className="mt-3 text-muted">
            This is a design concept for a fictional clinic. The appointment form does not send,
            save, or share anything you type, and this site sets no cookies of its own.
          </p>
          <p className="mt-3 text-muted">
            The map is loaded from OpenStreetMap, which has its own privacy policy. A real clinic
            would publish its full policy here, in line with the Data Privacy Act of 2012.
          </p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className={`${buttonBase} mt-6 w-full bg-primary text-white hover:bg-primary-hover sm:w-auto`}
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
