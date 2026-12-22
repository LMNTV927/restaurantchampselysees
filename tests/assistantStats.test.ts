import { describe, expect, it } from 'bun:test';
import {
  toAssistantRow, reservationStats, summarize, lastWeekday, parisDateKey, channelPerformance,
  customerHistory, listReservations, filterRows, originOf,
} from '../supabase/functions/_shared/assistantStats';

const today = '2026-12-22';
const raw = (o: Record<string, unknown>) => toAssistantRow({
  reservation_date: '2026-12-19', reservation_time: '21:00', guests_count: 4, status: 'show',
  customer_name: 'Client', customer_phone: '0600000001', created_at: '2026-12-10T12:00:00Z', ...o,
});
const rows = [
  raw({ guests_count: 10, status: 'show', channels: { name: 'Instagram' } }),
  raw({ guests_count: 6, status: 'show', source: 'OpenTable', customer_phone: '0600000002' }),
  raw({ guests_count: 8, status: 'no_show', utm_campaign: 'PMax-Paris', channels: { name: 'Google Ads' }, customer_phone: '0600000003' }),
  raw({ guests_count: 5, status: 'cancelled', customer_phone: '0600000004' }),
  raw({ guests_count: 2, status: 'confirmed', customer_phone: '0600000005' }),
  raw({ reservation_date: '2026-12-18', guests_count: 7, status: 'show', reservation_time: '01:00', customer_phone: '+33600000001' }),
];

describe("assistant : chiffres de présence", () => {
  it('compte comme venues uniquement les réservations « Présent »', () => {
    const s = summarize(filterRows(rows, { date_from: '2026-12-19', date_to: '2026-12-19' }), today);
    expect(s.presents).toEqual({ reservations: 2, personnes: 16 });
    expect(s.absents).toEqual({ reservations: 1, personnes: 8 });
    expect(s.annulees.personnes).toBe(5);
    expect(s.confirmees_non_pointees.reservations).toBe(1);
    expect(s.dont_passees_non_pointees).toBe(1);
  });
  it('arrondit les taux à l’entier et les calcule sur les réservations pointées', () => {
    const s = summarize(filterRows(rows, { date_from: '2026-12-19', date_to: '2026-12-19' }), today);
    expect(s.taux_presence_pct).toBe(67); // 16 / 24
    expect(s.taux_absence_pct).toBe(33);
    expect(summarize([], today).taux_presence_pct).toBeNull();
  });
  it('trouve le samedi dernier en heure de Paris', () => {
    expect(lastWeekday('2026-12-22', 'samedi')).toBe('2026-12-19');
    expect(lastWeekday('2026-12-19', 'samedi')).toBe('2026-12-12');
    expect(parisDateKey(new Date('2026-12-19T23:30:00Z'))).toBe('2026-12-20');
  });
  it('attribue l’origine comme le dashboard : campagne, puis source, puis lien de suivi', () => {
    expect(originOf({ utm_campaign: 'pmax-paris', source: 'OpenTable', channel_name: 'Google Ads' })).toBe('Google Ads - P-max');
    expect(originOf({ utm_campaign: 'Search-Brand', channel_name: 'Google Ads' })).toBe('Google Ads - Search');
    expect(originOf({ source: 'Téléphone', channel_name: 'Instagram' })).toBe('Manuel');
    expect(originOf({ source: 'TheFork' })).toBe('TheFork');
    expect(originOf({ channel_name: 'Instagram' })).toBe('Instagram');
  });
  it('regroupe par origine et filtre par jour, heure de service et taille', () => {
    const r = reservationStats(rows, { date_from: '2026-12-01', date_to: '2026-12-31', weekdays: ['samedi'], guests_min: 6 }, ['origine'], today) as any;
    expect(r.total.reservations).toBe(3);
    expect(r.groupes.map((g: any) => g.origine)).toEqual(['Instagram', 'Google Ads - P-max', 'OpenTable']);
    const late = filterRows(rows, { date_from: '2026-12-01', date_to: '2026-12-31', time_from: '23:00' });
    expect(late.map((x) => x.time)).toEqual(['01:00']);
  });
  it('croise clics et réservations prises par lien de suivi', () => {
    const p = channelPerformance(rows, { Instagram: 50, 'Google Ads': 200 }, '2026-12-01', '2026-12-31', today);
    const insta = p.liens_de_suivi.find((l) => l.lien_de_suivi === 'Instagram')!;
    expect(insta.clics).toBe(50);
    expect(insta.reservations_prises).toBe(1);
    expect(insta.taux_conversion_pct).toBe(2);
    expect(insta.presents.personnes).toBe(10);
    expect(p.liens_de_suivi.find((l) => l.lien_de_suivi === 'Google Ads')!.presents.personnes).toBe(0);
  });
  it('regroupe un client par téléphone quel que soit le format', () => {
    const c = customerHistory(rows, { sort: 'venues' });
    expect(c.clients[0]).toMatchObject({ reservations: 2, venues: 2, personnes_venues: 17 });
    expect(customerHistory(rows, { sort: 'absences' }).clients[0].absences).toBe(1);
  });
  it('ne transmet jamais les allergies ni le lien de modification', () => {
    const row = toAssistantRow({ reservation_date: '2026-12-19', reservation_time: '20:00', status: 'show', allergies: 'arachide', modification_token: 'secret', gclid: 'x' });
    const out = JSON.stringify([row, listReservations([row], { date_from: '2026-12-19', date_to: '2026-12-19' })]);
    expect(out).not.toContain('arachide');
    expect(out).not.toContain('secret');
  });
});
