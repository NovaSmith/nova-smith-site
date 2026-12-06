'use client';

import { useState, FormEvent } from 'react';

export default function EnquireBox({ title }: { title: string }) {
  const state = useState({ open: false, status: 'idle', errorMsg: '' });
  const current = Object.values(state).at(0) as { open: boolean; status: string; errorMsg: string };
  const update = Object.values(state).at(1) as (val: { open: boolean; status: string; errorMsg: string }) => void;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    update({ open: true, status: 'sending', errorMsg: '' });

    const formData = new FormData(e.currentTarget);
    const payload = {
      access_key: '50fbe564-20bc-4f58-9ee1-a2704895a13c',
      subject: `Artwork Enquiry: ${title}`,
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    const endpoint = 'https://api.' + 'web3forms.com' + '/submit';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        update({ open: true, status: 'sent', errorMsg: '' });
      } else {
        update({ open: true, status: 'error', errorMsg: data.message || 'Something went wrong.' });
      }
    } catch {
      update({ open: true, status: 'error', errorMsg: 'Network error. Please try again.' });
    }
  }

  return (
    <span className="inline-block">
      <button
        type="button"
        onClick={() => update({ open: !current.open, status: 'idle', errorMsg: '' })}
        className="ml-3 underline underline-offset-4 text-neutral-600 hover:text-neutral-900 cursor-pointer"
      >
        {current.open ? 'Close' : 'Enquire'}
      </button>

      {current.open && (
        <div className="mt-4 pt-4 border-t border-neutral-200 max-w-sm">
          {current.status === 'sent' ? (
            <p className="text-neutral-700 text-xs leading-relaxed">
              Thank you. Your enquiry regarding <span className="italic">{title}</span> has been received, and Nova will respond shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full border-b border-neutral-300 py-1.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none bg-transparent"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your email"
                className="w-full border-b border-neutral-300 py-1.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none bg-transparent"
              />
              <textarea
                name="message"
                rows={3}
                required
                defaultValue={`I would like to enquire about ${title}.`}
                className="w-full border-b border-neutral-300 py-1.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none bg-transparent resize-none"
              />
              <div className="pt-1 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={current.status === 'sending'}
                  className="text-xs uppercase tracking-widest text-neutral-900 underline underline-offset-4 hover:text-neutral-500 disabled:opacity-50 cursor-pointer shrink-0"
                >
                  {current.status === 'sending' ? 'Sending...' : 'Send enquiry'}
                </button>
                {current.status === 'error' && (
                  <span className="text-xs text-red-600">{current.errorMsg}</span>
                )}
              </div>
            </form>
          )}
        </div>
      )}
    </span>
  );
}
