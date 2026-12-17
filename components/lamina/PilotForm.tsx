'use client';

import { FormEvent, useCallback, useState } from 'react';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useCSRFToken, withCSRFToken } from '@/hooks/use-csrf-token';

type OrgType = 'hotel' | 'kitchen' | 'farm' | 'research' | 'other';

interface PilotFormState {
  name: string;
  email: string;
  organisation: string;
  type: OrgType;
  city: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  city?: string;
  message?: string;
  form?: string;
}

const INITIAL_STATE: PilotFormState = {
  name: '',
  email: '',
  organisation: '',
  type: 'kitchen',
  city: '',
  message: '',
};

const TYPE_LABELS: Record<OrgType, string> = {
  hotel: 'Hotel',
  kitchen: 'Commercial Kitchen',
  farm: 'Vertical Farm',
  research: 'Research',
  other: 'Other',
};

export function PilotForm() {
  const [formData, setFormData] = useState<PilotFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const { csrfToken, loading: csrfLoading, refreshToken } = useCSRFToken();

  const validate = useCallback((): boolean => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required';
    } else if (formData.name.trim().length > 100) {
      nextErrors.name = 'Name must be less than 100 characters';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Work email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address';
    } else if (formData.email.length > 254) {
      nextErrors.email = 'Email address is too long';
    }

    if (!formData.organisation.trim()) {
      nextErrors.organisation = 'Organisation is required';
    } else if (formData.organisation.trim().length > 100) {
      nextErrors.organisation = 'Organisation must be less than 100 characters';
    }

    if (!formData.city.trim()) {
      nextErrors.city = 'City is required';
    } else if (formData.city.trim().length > 80) {
      nextErrors.city = 'City must be less than 80 characters';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters';
    } else if (formData.message.trim().length > 4500) {
      nextErrors.message = 'Message must be less than 4500 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [formData]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    let activeToken = csrfToken;
    if (csrfLoading || !activeToken) {
      try {
        const tokenRes = await fetch('/api/csrf-token', {
          method: 'GET',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
        });
        if (tokenRes.ok) {
          const tokenData = (await tokenRes.json()) as { csrfToken?: string };
          activeToken = tokenData.csrfToken ?? null;
        }
      } catch {
        activeToken = null;
      }
      if (!activeToken) {
        await refreshToken();
        setStatus('error');
        setStatusMessage('Security token could not be loaded. Please try submitting again.');
        return;
      }
    }

    setStatus('submitting');
    setErrors({});
    setStatusMessage('');

    const companySummary = `${formData.organisation.trim()} (${TYPE_LABELS[formData.type]}, ${formData.city.trim()})`.slice(0, 100);
    const structuredMessage = `[LAMINA Pilot Enquiry]\nOrganisation: ${formData.organisation.trim()}\nType: ${TYPE_LABELS[formData.type]}\nCity: ${formData.city.trim()}\n\n${formData.message.trim()}`;

    try {
      const response = await fetch('/api/contact', {
        ...withCSRFToken(activeToken),
        method: 'POST',
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: companySummary,
          message: structuredMessage,
          hp_field: '',
          website: '',
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
        details?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.details) {
          setErrors(payload.details as FormErrors);
        }
        throw new Error(payload.error || 'Failed to submit pilot enquiry.');
      }

      setStatus('success');
      setStatusMessage(payload.message || 'Pilot enquiry received. We will respond by email.');
      setFormData(INITIAL_STATE);
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error ? err.message : 'Unable to send your enquiry right now. Please email hello@noxusdynamics.com.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border-2 border-[#1a1c1c] p-5 sm:p-8 shadow-[8px_8px_0px_0px_#1a1c1c]">
      {/* Honeypot fields hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lamina-hp">Leave this field empty</label>
        <input id="lamina-hp" name="hp_field" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        <input id="lamina-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="pilot-name" className="block font-mono-terminal text-xs font-bold uppercase tracking-widest mb-2 text-[#1a1c1c]">
            Name *
          </label>
          <input
            id="pilot-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'pilot-name-error' : undefined}
            className="w-full border-2 border-[#1a1c1c] bg-[#f9f9f9] px-3.5 py-2.5 text-sm text-[#1a1c1c] focus:outline-none focus:border-[#15803d] min-h-[44px]"
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="pilot-name-error" className="mt-1.5 font-mono-terminal text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pilot-email" className="block font-mono-terminal text-xs font-bold uppercase tracking-widest mb-2 text-[#1a1c1c]">
            Work Email *
          </label>
          <input
            id="pilot-email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'pilot-email-error' : undefined}
            className="w-full border-2 border-[#1a1c1c] bg-[#f9f9f9] px-3.5 py-2.5 text-sm text-[#1a1c1c] focus:outline-none focus:border-[#15803d] min-h-[44px]"
            placeholder="name@organisation.com"
          />
          {errors.email && (
            <p id="pilot-email-error" className="mt-1.5 font-mono-terminal text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pilot-organisation" className="block font-mono-terminal text-xs font-bold uppercase tracking-widest mb-2 text-[#1a1c1c]">
            Organisation *
          </label>
          <input
            id="pilot-organisation"
            name="organisation"
            type="text"
            required
            value={formData.organisation}
            onChange={(e) => setFormData((prev) => ({ ...prev, organisation: e.target.value }))}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? 'pilot-organisation-error' : undefined}
            className="w-full border-2 border-[#1a1c1c] bg-[#f9f9f9] px-3.5 py-2.5 text-sm text-[#1a1c1c] focus:outline-none focus:border-[#15803d] min-h-[44px]"
            placeholder="Kitchen, hotel, farm, or lab"
          />
          {errors.organisation && (
            <p id="pilot-organisation-error" className="mt-1.5 font-mono-terminal text-xs text-red-700" role="alert">
              {errors.organisation}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pilot-type" className="block font-mono-terminal text-xs font-bold uppercase tracking-widest mb-2 text-[#1a1c1c]">
              Type *
            </label>
            <select
              id="pilot-type"
              name="type"
              value={formData.type}
              onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value as OrgType }))}
              className="w-full border-2 border-[#1a1c1c] bg-[#f9f9f9] px-3 py-2.5 text-sm text-[#1a1c1c] focus:outline-none focus:border-[#15803d] min-h-[44px]"
            >
              <option value="hotel">Hotel</option>
              <option value="kitchen">Kitchen</option>
              <option value="farm">Farm</option>
              <option value="research">Research</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="pilot-city" className="block font-mono-terminal text-xs font-bold uppercase tracking-widest mb-2 text-[#1a1c1c]">
              City *
            </label>
            <input
              id="pilot-city"
              name="city"
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'pilot-city-error' : undefined}
              className="w-full border-2 border-[#1a1c1c] bg-[#f9f9f9] px-3.5 py-2.5 text-sm text-[#1a1c1c] focus:outline-none focus:border-[#15803d] min-h-[44px]"
              placeholder="e.g. Kochi"
            />
            {errors.city && (
              <p id="pilot-city-error" className="mt-1.5 font-mono-terminal text-xs text-red-700" role="alert">
                {errors.city}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="pilot-message" className="block font-mono-terminal text-xs font-bold uppercase tracking-widest mb-2 text-[#1a1c1c]">
          Message *
        </label>
        <textarea
          id="pilot-message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'pilot-message-error' : undefined}
          className="w-full border-2 border-[#1a1c1c] bg-[#f9f9f9] px-3.5 py-2.5 text-sm text-[#1a1c1c] focus:outline-none focus:border-[#15803d]"
          placeholder="Tell us about your kitchen or growing space, ambient conditions, and microgreen crops."
        />
        {errors.message && (
          <p id="pilot-message-error" className="mt-1.5 font-mono-terminal text-xs text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'success' && (
        <div className="mt-5 p-4 border-2 border-[#15803d] bg-[#f0fdf4] text-[#14532d] flex items-start gap-3" role="status" aria-live="polite">
          <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium">{statusMessage}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-5 p-4 border-2 border-red-700 bg-red-50 text-red-800 flex items-start gap-3" role="alert" aria-live="assertive">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium">{statusMessage}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-mono-terminal text-[11px] text-[#1a1c1c]/65">
          Or email directly: <a href="mailto:hello@noxusdynamics.com" className="underline hover:text-[#15803d]">hello@noxusdynamics.com</a>
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="bg-[#15803d] hover:bg-[#14532d] disabled:opacity-60 text-white font-mono-terminal text-xs font-bold uppercase tracking-widest px-6 py-3.5 border-2 border-[#1a1c1c] shadow-[4px_4px_0px_0px_#1a1c1c] transition-colors inline-flex items-center justify-center gap-2 min-h-[44px]"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <span>Submit pilot enquiry</span>
          )}
        </button>
      </div>
    </form>
  );
}
