import type { CSSProperties } from "react";
import { WEDDING } from "@/config/wedding";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Helper for CSS custom properties in inline styles, e.g. vars({ "--d": "0.3s" }). */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

export const hasDate = () => DATE_RE.test(WEDDING.event.date.trim());
export const hasTime = () => TIME_RE.test(WEDDING.event.time.trim());

/** The wedding start as an absolute moment (IST), or null while not confirmed. */
export function getEventStart(): Date | null {
  if (!hasDate()) return null;
  const { date, time, utcOffset } = WEDDING.event;
  const t = hasTime() ? time.trim() : "00:00";
  const d = new Date(`${date.trim()}T${t}:00${utcOffset}`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function getEventEnd(start: Date): Date {
  const { date, endTime, utcOffset } = WEDDING.event;
  if (TIME_RE.test(endTime.trim())) {
    const d = new Date(`${date.trim()}T${endTime.trim()}:00${utcOffset}`);
    if (!Number.isNaN(d.getTime()) && d > start) return d;
  }
  return new Date(start.getTime() + 3 * 60 * 60 * 1000);
}

export function formatEventDate(d: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: WEDDING.event.timeZone,
  }).format(d);
}

export function formatEventTime(d: Date) {
  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: WEDDING.event.timeZone,
  }).format(d);
  return `${time.toUpperCase()} ${WEDDING.event.timeZoneLabel}`;
}

export function venueLine() {
  const { venueName, venueArea, venueRegion } = WEDDING.event;
  return [venueName.trim(), `${venueArea}, ${venueRegion}`].filter(Boolean).join(", ");
}

/* ---------------------------------------------------------------- Calendar */
const toUtcStamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

function eventText() {
  const { groom, bride, map } = WEDDING;
  return {
    title: `Wedding of ${groom.name} & ${bride.name}`,
    details: `With the blessings of Almighty Allah, you are warmly invited to the wedding of ${groom.name} & ${bride.name}.\nLocation: ${map.url}`,
  };
}

export function googleCalendarUrl(start: Date, end: Date) {
  const { title, details } = eventText();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toUtcStamp(start)}/${toUtcStamp(end)}`,
    details,
    location: venueLine(),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcs(start: Date, end: Date) {
  const { title, details } = eventText();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rinshad & Fahida//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${toUtcStamp(start)}-rinshad-fahida-wedding`,
    `DTSTAMP:${toUtcStamp(new Date())}`,
    `DTSTART:${toUtcStamp(start)}`,
    `DTEND:${toUtcStamp(end)}`,
    `SUMMARY:${icsEscape(title)}`,
    `DESCRIPTION:${icsEscape(details)}`,
    `LOCATION:${icsEscape(venueLine())}`,
    `URL:${WEDDING.map.url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "rinshad-fahida-wedding.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
