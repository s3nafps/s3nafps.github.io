import assert from 'node:assert/strict'
import { loadFeed } from './github.ts'

const storage = new Map<string, string>()
const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
const oldFetch = globalThis.fetch
const date = '2026-01-16T11:33:45Z'
const sha = 'a'.repeat(40)
const commit = {
  sha,
  repository: { full_name: 's3nafps/test' },
  commit: { message: 'First line\n\nLong body', committer: { date, email: 'private@example.com' } },
}

try {
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: { getItem: (key: string) => storage.get(key), setItem: (key: string, value: string) => storage.set(key, value) },
  })
  let calls = 0
  globalThis.fetch = async (url, options) => {
    calls++
    assert.ok(options?.signal instanceof AbortSignal)
    assert.match(String(url), /^https:\/\/api\.github\.com\/.+per_page=\d+$/)
    if (String(url).includes('search/commits')) {
      return Response.json({ items: [null, { ...commit, sha: 'invalid' }, commit] })
    }
    if (String(url).includes('/releases')) {
      return Response.json([{ tag_name: 'next', draft: true, published_at: date }, { tag_name: 'v1/rc', published_at: date }])
    }
    const repo = { name: 'trackr', pushed_at: date }
    return Response.json([{ ...repo, fork: true }, { ...repo, private: true }, { ...repo, pushed_at: 'invalid' }, repo])
  }

  const [first, second] = await Promise.all([loadFeed('commits'), loadFeed('commits')])
  assert.deepEqual(first, [{ title: 'First line', detail: 's3nafps/test · aaaaaaa', path: `s3nafps/test/commit/${sha}`, date }])
  assert.deepEqual(second, first)
  assert.deepEqual(await loadFeed('commits'), first)
  assert.doesNotMatch([...storage.values()].join(''), /private@example|Long body/)
  assert.equal(calls, 1, 'concurrent loads and fresh cache hits share a single request')
  assert.deepEqual((await loadFeed('repos')).map(row => row.path), ['s3nafps/trackr'])
  assert.deepEqual((await loadFeed('releases')).map(row => row.path), ['s3nafps/trackr/releases/tag/v1%2Frc'])

  for (const key of storage.keys()) storage.set(key, JSON.stringify({ expires: 0, rows: [] }))
  globalThis.fetch = async () => new Response('', { status: 403 })
  await assert.rejects(loadFeed('commits'), /403/)
  globalThis.fetch = async () => Response.json({})
  await assert.rejects(loadFeed('commits'), /Invalid/)
} finally {
  globalThis.fetch = oldFetch
  if (oldStorage) Object.defineProperty(globalThis, 'sessionStorage', oldStorage)
  else Reflect.deleteProperty(globalThis, 'sessionStorage')
}
console.log('GitHub activity checks passed')
