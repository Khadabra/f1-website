import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveInitialIntroState,
  getDestinationById,
  getNextAndPrevDestinations,
  filterNewsArticles,
  formatRacingNumber,
  validateConceptIntegrity,
} from './navigationLogic';

test('resolveInitialIntroState skips intro when ?autostart=1 is present', () => {
  const state = resolveInitialIntroState('?autostart=1', false);
  assert.equal(state.showIntro, false);
  assert.equal(state.skipReason, 'autostart');
});

test('resolveInitialIntroState respects prefers-reduced-motion', () => {
  const state = resolveInitialIntroState('', true);
  assert.equal(state.showIntro, false);
  assert.equal(state.skipReason, 'reduced-motion');
});

test('validateConceptIntegrity confirms 8 primary pages and all 6 required fictional concept partners', () => {
  const integrity = validateConceptIntegrity();
  assert.equal(integrity.navCount, 8);
  assert.equal(integrity.partnerCount, 6);
  assert.equal(integrity.hasAllRequiredPartners, true);
});

test('getNextAndPrevDestinations wraps correctly across 01 to 08 routes', () => {
  const homeNeighbors = getNextAndPrevDestinations('home');
  assert.equal(homeNeighbors.current.index, '01');
  assert.equal(homeNeighbors.prev.id, 'collection');
  assert.equal(homeNeighbors.next.id, 'team');
  assert.equal(getDestinationById('identity').index, '06');
});

test('filterNewsArticles filters by category and returns all for ALL', () => {
  const all = filterNewsArticles('ALL');
  assert.equal(all.length, 4);
  const aeroOnly = filterNewsArticles('Aero & Engineering');
  assert.equal(aeroOnly.length, 1);
  assert.equal(aeroOnly[0].id, 'wind-tunnel-correlation-hg26');
});

test('formatRacingNumber clamps and pads two-digit racing numbers', () => {
  assert.equal(formatRacingNumber(7), '07');
  assert.equal(formatRacingNumber('24'), '24');
  assert.equal(formatRacingNumber(140), '99');
  assert.equal(formatRacingNumber('abc'), '24');
});
