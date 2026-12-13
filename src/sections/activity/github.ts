import { profile } from '../../data/profile.ts'
import { trackr } from '../../data/projects.ts'

const owner = new URL(profile.links.github).pathname.slice(1)
const app = new URL(trackr.repo).pathname.slice(1)
const paths = {
  commits: `search/commits?q=author:${owner}&sort=committer-date&order=desc&per_page=3`,
  repos: `users/${owner}/repos?type=owner&sort=pushed&per_page=10`,
  releases: `repos/${app}/releases?per_page=2`,
}
export type Feed = keyof typeof paths
export type Entry = { title: string; detail: string; path: string; date: string }

export const sources = {
  commits: `https://github.com/search?q=author%3A${owner}&type=commits&s=committer-date&o=desc`,
  repos: `${profile.links.github}?tab=repositories`,
  releases: `${trackr.repo}/releases`,
}

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object'
}

function validEntry(value: unknown): value is Entry {
  return record(value) && typeof value.title === 'string' && !!value.title
    && typeof value.detail === 'string' && typeof value.path === 'string'
    && /^[\w-]+\/[\w.-]+(?:\/(?:commit\/[a-f0-9]{40}|releases\/tag\/[^/]+))?$/.test(value.path)
    && typeof value.date === 'string' && Number.isFinite(Date.parse(value.date))
}

function parseEntry(feed: Feed, item: unknown): Entry | undefined {
  if (!record(item)) return
  if (feed === 'commits') {
    const { commit, repository, sha } = item
    if (!record(commit) || !record(commit.committer) || !record(repository) || repository.private
      || typeof commit.message !== 'string' || typeof sha !== 'string') return
    const row = {
      title: commit.message.split('\n', 1)[0].trim().slice(0, 160),
      detail: `${repository.full_name} · ${sha.slice(0, 7)}`,
      path: `${repository.full_name}/commit/${sha}`,
      date: commit.committer.date,
    }
    return validEntry(row) ? row : undefined
  }
  if (feed === 'repos') {
    if (item.fork || item.private || typeof item.name !== 'string') return
    const row = { title: item.name, detail: item.language ?? '', path: `${owner}/${item.name}`, date: item.pushed_at }
    return validEntry(row) ? row : undefined
  }
  if (item.draft || typeof item.tag_name !== 'string' || !item.tag_name) return
  const row = {
    title: `${trackr.title} ${item.tag_name}`,
    detail: '',
    path: `${app}/releases/tag/${encodeURIComponent(item.tag_name)}`,
    date: item.published_at,
  }
  return validEntry(row) ? row : undefined
}

const ttl = 15 * 60_000
const pending = new Map<Feed, Promise<Entry[]>>()

async function request(feed: Feed): Promise<Entry[]> {
  const key = `github-v1:${paths[feed]}`
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) ?? 'null')
    if (cached?.expires > Date.now() && Array.isArray(cached.rows) && cached.rows.every(validEntry)) return cached.rows
  } catch { /* Browsing with storage blocked or an invalid cache. */ }

  const response = await fetch(`https://api.github.com/${paths[feed]}`, { signal: AbortSignal.timeout(6000) })
  if (!response.ok) throw new Error(`GitHub: ${response.status}`)
  const data: unknown = await response.json()
  const list = feed === 'commits' && record(data) ? data.items : data
  if (!Array.isArray(list)) throw new Error('Invalid GitHub response')

  // Keep only display data, never raw commit metadata such as author email addresses.
  const rows = list.map(item => parseEntry(feed, item)).filter(row => row !== undefined).slice(0, feed === 'releases' ? 2 : 3)
  try {
    sessionStorage.setItem(key, JSON.stringify({ expires: Date.now() + ttl, rows }))
  } catch { /* The live results still work without storage. */ }
  return rows
}

// Concurrent mounts (including development Strict Mode) share each in-flight request.
export function loadFeed(feed: Feed): Promise<Entry[]> {
  const current = pending.get(feed)
  if (current) return current
  const result = request(feed).finally(() => pending.delete(feed))
  pending.set(feed, result)
  return result
}
