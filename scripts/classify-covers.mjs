import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const COVER_CATEGORY = '硬是睡不着'
export const MODEL_ID = 'Xenova/clip-vit-base-patch32'
const modelVersion = 'cover-v1'
const prompts = [
  'An adult woman showing her bare legs in shorts or a short skirt',
  'An adult woman wearing a revealing outfit',
  'An adult woman in a modest fully covered outfit',
  'A close up portrait of a person with no legs visible',
  'Hands and a microphone for an ASMR video',
  'Objects or scenery with no person visible',
  'A fully clothed person sitting indoors',
]
const positivePrompts = new Set(prompts.slice(0, 2))

export function decideCoverCategory(results) {
  const positive = Math.max(0, ...results.filter((result) => positivePrompts.has(result.label)).map((result) => result.score))
  const negative = Math.max(0, ...results.filter((result) => !positivePrompts.has(result.label)).map((result) => result.score))
  return { match: positive >= 0.38 && positive - negative >= 0.16, confidence: Number(positive.toFixed(3)) }
}

function safeThumbnail(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && (parsed.hostname === 'i.ytimg.com' || /^(?:i[0-9]|static)\.hdslb\.com$/.test(parsed.hostname))
  } catch { return false }
}

export function applyCoverCategory(video, match) {
  video.categories = [...new Set((video.categories || []).filter((category) => category !== COVER_CATEGORY))]
  if (match) video.categories.push(COVER_CATEGORY)
  return video
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const dataPath = path.join(root, 'public/data/rankings.json')
  const data = JSON.parse(await fs.readFile(dataPath, 'utf8'))
  const limit = Math.max(0, Number(process.env.COVER_SCAN_LIMIT || 120))
  const priorityCreators = new Set((process.env.COVER_PRIORITY_CREATORS || '').split(',').map((id) => id.trim()).filter(Boolean))
  const candidates = [...data.videos.youtube, ...data.videos.bilibili]
    .filter((video) => video.durationSeconds >= 180 && safeThumbnail(video.thumbnail))
    .filter((video) => !(video.coverReview?.status === 'verified' && video.coverReview.thumbnail === video.thumbnail))
    .filter((video) => video.coverReview?.thumbnail !== video.thumbnail || video.coverReview?.version !== modelVersion ||
      (video.coverReview?.status === 'unavailable' && Date.now() - Date.parse(video.coverReview.checkedAt || 0) > 7 * 86_400_000))
    .sort((a, b) => Number(priorityCreators.has(String(b.creatorId))) - Number(priorityCreators.has(String(a.creatorId))) ||
      Number(b.femaleHost) - Number(a.femaleHost) || b.views - a.views)
    .slice(0, limit)
  if (!candidates.length) { console.log('cover scan: no pending thumbnails'); return }

  let classifier
  let RawImage
  try {
    const transformers = await import('@huggingface/transformers').catch(() => import('../node_modules/@huggingface/transformers/dist/transformers.web.js'))
    RawImage = transformers.RawImage
    transformers.env.cacheDir = path.join(root, '.cache/cover-model')
    transformers.env.allowLocalModels = false
    classifier = await transformers.pipeline('zero-shot-image-classification', MODEL_ID)
  } catch (error) {
    console.warn(`cover scan unavailable: ${String(error.message || error)}`)
    return
  }

  let matched = 0
  let checked = 0
  for (const video of candidates) {
    const checkedAt = new Date().toISOString()
    try {
      const response = await fetch(video.thumbnail, {
        headers: { 'user-agent': 'Mozilla/5.0', referer: video.platform === 'bilibili' ? 'https://www.bilibili.com/' : 'https://www.youtube.com/' },
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error(`thumbnail HTTP ${response.status}`)
      const blob = await response.blob()
      if (!blob.type.startsWith('image/') || blob.size > 2_000_000) throw new Error('thumbnail type or size not supported')
      const image = await RawImage.fromBlob(blob)
      const decision = decideCoverCategory(await classifier(image, prompts))
      applyCoverCategory(video, decision.match)
      video.coverReview = { version: modelVersion, model: MODEL_ID, thumbnail: video.thumbnail, status: 'checked', match: decision.match, confidence: decision.confidence, checkedAt }
      matched += Number(decision.match)
      checked += 1
    } catch (error) {
      video.coverReview = { version: modelVersion, model: MODEL_ID, thumbnail: video.thumbnail, status: 'unavailable', match: false, confidence: 0, checkedAt }
      console.warn(`cover ${video.platform}:${video.id}: ${String(error.message || error)}`)
    }
  }
  await fs.writeFile(dataPath, `${JSON.stringify(data, null, 2)}\n`)
  console.log(`cover scan: ${checked} checked, ${matched} marked ${COVER_CATEGORY}`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
