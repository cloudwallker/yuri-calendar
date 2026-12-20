import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCalendar, parseDateQuery } from '../assets/calendar.js';

test('jump by month/day or ordinal reaches every date, including leap day', () => {
  for (const month of buildCalendar()) {
    for (const day of month.days) {
      assert.equal(parseDateQuery(String(day.ordinal)), day.key);
      assert.equal(parseDateQuery(month.month + '/' + day.day), day.key);
      assert.equal(parseDateQuery(day.key), day.key);
    }
  }
  assert.equal(parseDateQuery(' 060 '), '02-29');
});

test('reject invalid month lengths and ordinals', () => {
  for (const input of ['', '0', '367', '2/30', '04-31', '13-01', '1e2', '2024-02-29'])
    assert.equal(parseDateQuery(input), null);
});
