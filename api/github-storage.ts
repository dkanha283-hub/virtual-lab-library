import type { VercelRequest, VercelResponse } from '@vercel/node'

const GITHUB_API = 'https://api.github.com'
const ALLOWED_CATEGORIES = new Set(['html', 'circuits', 'ppt', 'pdf', 'docs'])

function sanitizeSegment(input: string): string {
  return (
    (input || 'general')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'general'
  )
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '15mb',
    },
  },
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const token = process.env.GITHUB_TOKEN
  const owner = process.env.GITHUB_OWNER || 'dkanha283-hub'
  const repo = process.env.GITHUB_REPO || 'virtual-lab-library'
  const branch = process.env.GITHUB_BRANCH || 'main'

  if (!token) {
    return res.status(500).json({ ok: false, error: 'Missing GITHUB_TOKEN in Vercel Environment Variables' })
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  }

  try {
    // GET: Fetch file directly from GitHub (works immediately even before Vercel rebuild finishes)
    if (req.method === 'GET') {
      const filePath = String(req.query.path || '').replace(/^\/+/, '')
      if (!filePath.startsWith('public/virtual-labs/')) {
        return res.status(400).json({ ok: false, error: 'Invalid path' })
      }
      const ghRes = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/contents/${filePath}?ref=${branch}`, { headers })
      if (!ghRes.ok) {
        return res.status(ghRes.status).json({ ok: false, error: 'File not found in GitHub' })
      }
      const data = await ghRes.json()
      const rawBase64 = String(data.content || '').replace(/\n/g, '')
      const asText = req.query.encoding !== 'base64'
      const content = asText ? Buffer.from(rawBase64, 'base64').toString('utf8') : rawBase64
      return res.status(200).json({ ok: true, content, sha: data.sha, path: filePath })
    }

    // POST / PUT: Create or Update any asset in public/virtual-labs/<category>/<branch>/<lab>/<fileName>
    if (req.method === 'POST' || req.method === 'PUT') {
      const { category = 'html', branchName, labName, fileName, content, isBase64 = false, commitMessage } = req.body || {}
      const safeCategory = ALLOWED_CATEGORIES.has(String(category)) ? String(category) : 'html'

      if (!fileName || typeof content !== 'string') {
        return res.status(400).json({ ok: false, error: 'fileName and content are required' })
      }

      const safeBranch = sanitizeSegment(branchName)
      const safeLab = sanitizeSegment(labName)
      const safeFile = String(fileName).replace(/[^a-zA-Z0-9._-]+/g, '-')
      const repoPath = `public/virtual-labs/${safeCategory}/${safeBranch}/${safeLab}/${safeFile}`
      const publicUrl = `/virtual-labs/${safeCategory}/${safeBranch}/${safeLab}/${safeFile}`

      let existingSha: string | undefined
      const checkRes = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/contents/${repoPath}?ref=${branch}`, { headers })
      if (checkRes.ok) {
        const existing = await checkRes.json()
        existingSha = existing.sha
      }

      const encodedContent = isBase64
        ? content.replace(/^data:[^;]+;base64,/, '')
        : Buffer.from(content, 'utf8').toString('base64')

      const putRes = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/contents/${repoPath}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: commitMessage || `${existingSha ? 'Update' : 'Upload'} ${repoPath}`,
          content: encodedContent,
          branch,
          ...(existingSha ? { sha: existingSha } : {}),
        }),
      })

      const putData = await putRes.json()
      if (!putRes.ok) {
        return res.status(putRes.status).json({ ok: false, error: putData?.message || 'GitHub upload failed' })
      }

      return res.status(200).json({
        ok: true,
        category: safeCategory,
        repoPath,
        publicUrl,
        rawUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${repoPath}`,
        sha: putData?.content?.sha,
      })
    }

    // DELETE: Remove asset from GitHub when admin deletes or replaces it
    if (req.method === 'DELETE') {
      const { repoPath, commitMessage } = req.body || {}
      const cleanPath = String(repoPath || '').replace(/^\/+/, '')
      if (!cleanPath.startsWith('public/virtual-labs/')) {
        return res.status(400).json({ ok: false, error: 'Invalid repoPath' })
      }

      const checkRes = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/contents/${cleanPath}?ref=${branch}`, { headers })
      if (checkRes.status === 404) {
        return res.status(200).json({ ok: true, deleted: false, message: 'Already absent in GitHub' })
      }
      const existing = await checkRes.json()

      const delRes = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/contents/${cleanPath}`, {
        method: 'DELETE',
        headers,
        body: JSON.stringify({
          message: commitMessage || `Delete ${cleanPath}`,
          sha: existing.sha,
          branch,
        }),
      })

      const delData = await delRes.json()
      if (!delRes.ok) {
        return res.status(delRes.status).json({ ok: false, error: delData?.message || 'GitHub delete failed' })
      }

      return res.status(200).json({ ok: true, deleted: true, repoPath: cleanPath })
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  } catch (err: any) {
    return res.status(500).json({ ok: false, error: err?.message || 'Internal GitHub storage error' })
  }
}
