import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS } from './translations';

test('English and Sinhala dictionaries contain identical non-empty keys', () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const siKeys = Object.keys(TRANSLATIONS.si).sort();

  assert.deepEqual(enKeys, siKeys, 'EN and SI translation key sets must match');

  for (const key of enKeys) {
    const enVal = TRANSLATIONS.en[key as keyof typeof TRANSLATIONS.en];
    const siVal = TRANSLATIONS.si[key as keyof typeof TRANSLATIONS.si];
    assert.ok(typeof enVal === 'string' && enVal.trim().length > 0, `Empty EN key: ${key}`);
    assert.ok(typeof siVal === 'string' && siVal.trim().length > 0, `Empty SI key: ${key}`);
  }
});
