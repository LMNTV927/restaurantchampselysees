import { describe, expect, it } from 'bun:test';
import { CONTEXT_MESSAGES, contextWindow, conversationTitle } from '../supabase/functions/_shared/assistantConversation';
import { groupConversations } from '../src/lib/assistantHistory';

describe('historique des discussions de l\'assistant', () => {
  it('prend la première question comme titre, raccourcie', () => {
    expect(conversationTitle('  Combien de personnes\nsamedi ? ')).toBe('Combien de personnes samedi ?');
    const long = conversationTitle('a'.repeat(200));
    expect(long.length).toBe(60);
    expect(long.endsWith('…')).toBe(true);
    expect(conversationTitle('   ')).toBe('Nouvelle discussion');
  });

  it('transmet les 40 derniers messages et commence par une question', () => {
    const all = Array.from({ length: 51 }, (_, i) => ({ role: i % 2 === 0 ? 'user' as const : 'assistant' as const, content: `m${i}` }));
    const win = contextWindow(all);
    expect(CONTEXT_MESSAGES).toBe(40);
    expect(win.length).toBe(39);
    expect(win[0]).toEqual({ role: 'user', content: 'm12' });
    expect(win[win.length - 1].content).toBe('m50');
    expect(contextWindow([{ role: 'assistant', content: 'x' }])).toEqual([]);
  });

  it('range les discussions par Aujourd\'hui, 7 derniers jours, Plus ancien', () => {
    const now = new Date('2026-12-22T11:00:00Z');
    const groups = groupConversations([
      { id: 'a', updated_at: '2026-12-22T08:00:00Z' },
      { id: 'b', updated_at: '2026-12-21T22:30:00Z' },
      { id: 'c', updated_at: '2026-12-17T10:00:00Z' },
      { id: 'd', updated_at: '2026-11-01T10:00:00Z' },
    ], now);
    expect(groups.map((g) => [g.label, g.items.map((i) => i.id)])).toEqual([
      ['Aujourd\'hui', ['a']],
      ['7 derniers jours', ['b', 'c']],
      ['Plus ancien', ['d']],
    ]);
  });
});
