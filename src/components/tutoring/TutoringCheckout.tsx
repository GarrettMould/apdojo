'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CalendarCheck, Check, Clock, Globe, Lock, RotateCcw, Star, Video } from 'lucide-react';
import { FREE_SEASON_PASS_LINE, TUTOR, type TutoringSessionType } from '@/data/tutoring';
import { TutoringBookingEmbed } from './TutoringBookingEmbed';
import headshot from '../../../public/images/Headshot.jpg';

const panel = 'rounded-[20px] border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]';
/** Zooms the full-length headshot in on head and shoulders for the circular crop. */
const headshotCrop = 'object-cover object-[50%_0%] scale-[1.35] origin-[50%_12%]';

/**
 * The booking checkout: an order summary (tutor, session, price, what's included, policies) beside the
 * Cal.com calendar, where the time, details and payment are entered. `?session=<id>` preselects a type.
 * A private rate link has no "Back to tutoring", since that page shows the standard price.
 */
export function TutoringCheckout({
  sessions,
  isPrivateRate = false,
  invalidRate = false,
}: {
  sessions: TutoringSessionType[];
  isPrivateRate?: boolean;
  /** The link had a rate code that doesn't match any private rate. */
  invalidRate?: boolean;
}) {
  const requested = useSearchParams().get('session');
  const [activeId, setActiveId] = useState(
    sessions.find((s) => s.id === requested)?.id ?? sessions[0]?.id,
  );
  const active = sessions.find((s) => s.id === activeId) ?? sessions[0];
  if (!active) return null;

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-3 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="flex flex-col gap-3">
        {isPrivateRate ? null : (
          <Link
            href="/tutoring"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to tutoring
          </Link>
        )}
        <h1 className="text-[28px] font-bold tracking-tight text-slate-900 sm:text-[32px]">Book your session</h1>
        {invalidRate ? (
          <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
            This private booking link isn&apos;t active, so the standard price is shown. If you were sent a custom
            rate, please ask for a new link before booking.
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Order summary */}
        <aside aria-label="Booking summary" className="flex flex-col gap-4 lg:sticky lg:top-24">
          <div className={`${panel} flex flex-col`}>
            <div className="flex items-center gap-3.5 border-b border-slate-100 p-5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-slate-100 ring-2 ring-blue-50">
                <Image src={headshot} alt={`${TUTOR.name}, AP Economics tutor`} fill sizes="56px" className={headshotCrop} />
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="font-bold text-slate-900">{TUTOR.name}</p>
                <p className="text-[13px] text-slate-600">AP Economics teacher · {TUTOR.yearsTeaching} years</p>
                <p className="flex items-center gap-1.5 text-[13px] text-slate-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden />
                  <span>
                    <span className="font-semibold text-slate-900">{TUTOR.averageRating}</span> · {TUTOR.fiveStarReviews} reviews
                  </span>
                </p>
              </div>
            </div>

            {sessions.length > 1 ? (
              <fieldset className="flex flex-col gap-2 border-b border-slate-100 p-5">
                <legend className="mb-2 text-[12px] font-bold uppercase tracking-wider text-slate-500">Session</legend>
                {sessions.map((s) => {
                  const selected = s.id === active.id;
                  return (
                    <label
                      key={s.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
                        selected ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="session-type"
                          value={s.id}
                          checked={selected}
                          onChange={() => setActiveId(s.id)}
                          className="h-4 w-4 accent-blue-600"
                        />
                        <span className="text-sm font-semibold text-slate-900">{s.name}</span>
                      </span>
                      <span className="text-sm font-bold text-slate-900">{s.price}</span>
                    </label>
                  );
                })}
              </fieldset>
            ) : null}

            <div className="flex flex-col gap-3 border-b border-slate-100 p-5">
              {sessions.length === 1 ? <p className="font-bold text-slate-900">{active.name}</p> : null}
              <ul className="flex flex-col gap-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden /> 60 minutes, one-on-one
                </li>
                <li className="flex items-center gap-2.5">
                  <Video className="h-4 w-4 shrink-0 text-slate-400" aria-hidden /> Google Meet, link sent by email
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-slate-400" aria-hidden /> Times shown in your time zone
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-b border-slate-100 p-5">
              <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {[...active.includes, FREE_SEASON_PASS_LINE].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" strokeWidth={2.5} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-baseline justify-between p-5">
              <span className="text-base font-semibold text-slate-900">Total</span>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                {active.price}
                {active.priceUnit === 'per hour' ? <span className="text-sm font-semibold text-slate-500"> / session</span> : null}
              </span>
            </div>
          </div>

          <ul className="flex flex-col gap-2.5 px-1 text-[13px] leading-relaxed text-slate-600">
            <li className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
              You pay when you confirm your booking. Card payments are processed securely by Stripe.
            </li>
            <li className="flex items-start gap-2.5">
              <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
              Free cancellation up to 24 hours before your session. Reschedule anytime from your confirmation email.
            </li>
            <li className="flex items-start gap-2.5">
              <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
              Your booking shows up in My Bookings when you&apos;re signed in.
            </li>
          </ul>
        </aside>

        {/* Calendar: pick a time, enter details, pay */}
        <section aria-labelledby="calendar-heading" className={`${panel} flex flex-col overflow-hidden`}>
          <header className="flex flex-col gap-1 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:px-6">
            <h2 id="calendar-heading" className="text-lg font-bold text-slate-900">
              Choose a time
            </h2>
            <p className="text-sm text-slate-600">Pick a day and time, then add your details and payment to confirm.</p>
          </header>
          <div className="h-[80svh] min-h-[620px] lg:h-[calc(100svh-15rem)] lg:min-h-[680px]">
            <TutoringBookingEmbed key={active.id} session={active} />
          </div>
        </section>
      </div>
    </div>
  );
}
