import test from 'node:test';
import assert from 'node:assert/strict';
import {
  haversineKm,
  isTrustedExternalUrl,
  RIXORA_STUDIO_URL,
  SRI_PADA_GAME_URL,
  SRI_PADA_LANDMARKS,
  SRI_PADA_SUMMIT_GEO,
} from './mountainMath';

test('All required Sri Pada landmarks exist with valid Sri Lankan coordinates', () => {
  const ids = SRI_PADA_LANDMARKS.map((m) => m.id);
  for (const required of [
    'summit',
    'nallathanniya',
    'hatton',
    'palabaddala',
    'ratnapura',
    'erathna',
    'murraywatte',
  ]) {
    assert.ok(ids.includes(required as (typeof ids)[number]), `missing landmark ${required}`);
  }

  for (const landmark of SRI_PADA_LANDMARKS) {
    assert.ok(landmark.geo.lat > 6.5 && landmark.geo.lat < 7.1, `unexpected lat for ${landmark.id}`);
    assert.ok(landmark.geo.lng > 80.2 && landmark.geo.lng < 80.8, `unexpected lng for ${landmark.id}`);
  }
});

test('Sri Pada summit has the highest elevation among all landmarks', () => {
  for (const landmark of SRI_PADA_LANDMARKS) {
    if (landmark.id !== 'summit') {
      assert.ok(
        SRI_PADA_SUMMIT_GEO.elevationMeters > landmark.geo.elevationMeters,
        `summit must be higher than ${landmark.id}`
      );
    }
  }
});

test('haversineKm measures realistic straight-line distance from Nallathanniya to Summit', () => {
  const nalla = SRI_PADA_LANDMARKS.find((m) => m.id === 'nallathanniya')!.geo;
  const km = haversineKm(nalla, SRI_PADA_SUMMIT_GEO);
  assert.ok(km > 2.5 && km < 5.0, `straight-line distance should be ~3.5 km, got ${km}`);
});

test('isTrustedExternalUrl validates Sri Pada 1600 and RIXORA STUDIO URLs', () => {
  assert.equal(isTrustedExternalUrl(SRI_PADA_GAME_URL, ['sripada1600.online']), true);
  assert.equal(
    isTrustedExternalUrl(RIXORA_STUDIO_URL, ['rixorastudio.rixorastudio.workers.dev']),
    true
  );
  assert.equal(isTrustedExternalUrl('javascript:alert(1)', ['sripada1600.online']), false);
});
