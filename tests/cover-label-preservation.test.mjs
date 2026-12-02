import test from 'node:test'
import assert from 'node:assert/strict'
import { mergeVideos as mergeYoutube } from '../scripts/collect-youtube-public.mjs'
import { mergeVideos as mergeBilibili } from '../scripts/collect.mjs'

const previous = {
  id: 'cover-test', title: 'ASMR 助眠轻语', description: '睡前放松', durationSeconds: 1200,
  creatorName: '测试创作者', views: 100, thumbnail: 'https://i.ytimg.com/vi/cover-test/hqdefault.jpg?old=1',
  categories: ['耳语', '硬是睡不着'],
  coverReview: { version: 'manual-v2', status: 'verified', match: true, thumbnail: 'https://i.ytimg.com/vi/cover-test/hqdefault.jpg?old=1' },
}

test('daily metadata refresh keeps a verified cover label when the image path is unchanged', () => {
  const fresh = { ...previous, views: 200, thumbnail: 'https://i.ytimg.com/vi/cover-test/hqdefault.jpg?new=1', categories: ['耳语'], coverReview: undefined }
  for (const result of [mergeYoutube([previous], [fresh]), mergeBilibili([previous], [fresh], 'youtube', new Date().toISOString())]) {
    assert.equal(result[0].views, 200)
    assert.ok(result[0].categories.includes('硬是睡不着'))
    assert.equal(result[0].coverReview.status, 'verified')
  }
})

test('a changed cover does not retain the old manual label', () => {
  const fresh = { ...previous, thumbnail: 'https://i.ytimg.com/vi/cover-test/new-cover.jpg', categories: ['耳语'], coverReview: undefined }
  for (const result of [mergeYoutube([previous], [fresh]), mergeBilibili([previous], [fresh], 'youtube', new Date().toISOString())]) {
    assert.deepEqual(result[0].categories, ['耳语'])
    assert.equal(result[0].coverReview, undefined)
  }
})
