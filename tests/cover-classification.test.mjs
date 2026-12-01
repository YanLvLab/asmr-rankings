import test from 'node:test'
import assert from 'node:assert/strict'
import { applyCoverCategory, COVER_CATEGORY, decideCoverCategory } from '../scripts/classify-covers.mjs'

test('requires a strong cover signal before adding the special category', () => {
  const clear = decideCoverCategory([
    { label: 'An adult woman showing her bare legs in shorts or a short skirt', score: 0.61 },
    { label: 'A close up portrait of a person with no legs visible', score: 0.21 },
  ])
  const uncertain = decideCoverCategory([
    { label: 'An adult woman wearing a revealing outfit', score: 0.39 },
    { label: 'A fully clothed person sitting indoors', score: 0.30 },
  ])
  assert.equal(clear.match, true)
  assert.equal(uncertain.match, false)
})

test('rechecking a changed cover removes a stale special category', () => {
  const video = { categories: ['耳语', COVER_CATEGORY] }
  applyCoverCategory(video, false)
  assert.deepEqual(video.categories, ['耳语'])
})
