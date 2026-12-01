export type GitHubAssetCategory = 'html' | 'circuits' | 'ppt' | 'pdf' | 'docs'

export interface GitHubUploadResult {
  ok: boolean
  category?: GitHubAssetCategory
  repoPath?: string
  publicUrl?: string
  rawUrl?: string
  sha?: string
  error?: string
}

export function detectCategoryFromFilename(fileName: string): GitHubAssetCategory {
  const lower = fileName.toLowerCase()
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'html'
  if (/\.(png|jpe?g|webp|gif|svg)$/.test(lower)) return 'circuits'
  if (/\.(ppt|pptx)$/.test(lower)) return 'ppt'
  if (lower.endsWith('.pdf')) return 'pdf'
  return 'docs'
}

export async function uploadAssetToGitHub(params: {
  category: GitHubAssetCategory
  branchName: string
  labName: string
  fileName: string
  content: string
  isBase64?: boolean
  commitMessage?: string
}): Promise<GitHubUploadResult> {
  try {
    const res = await fetch('/api/github-storage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    })
    return await res.json()
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Failed to upload asset to GitHub' }
  }
}

export async function uploadBrowserFileToGitHub(params: {
  file: File
  branchName: string
  labName: string
  category?: GitHubAssetCategory
  customFileName?: string
  commitMessage?: string
}): Promise<GitHubUploadResult> {
  const { file, branchName, labName, customFileName, commitMessage } = params
  const fileName = customFileName || file.name
  const category = params.category || detectCategoryFromFilename(fileName)

  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })

  return uploadAssetToGitHub({
    category,
    branchName,
    labName,
    fileName,
    content: base64,
    isBase64: true,
    commitMessage,
  })
}

export async function deleteAssetFromGitHub(
  publicOrRepoPath: string,
  commitMessage?: string
): Promise<{ ok: boolean; error?: string }> {
  if (!publicOrRepoPath) return { ok: true }
  const clean = publicOrRepoPath
    .replace(/^https?:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[^/]+\//, '')
    .replace(/^\/+/, '')
  const repoPath = clean.startsWith('public/') ? clean : `public/${clean}`
  if (!repoPath.startsWith('public/virtual-labs/')) return { ok: true }

  try {
    const res = await fetch('/api/github-storage', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ repoPath, commitMessage }),
    })
    return await res.json()
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Failed to delete asset from GitHub' }
  }
}

export async function fetchHtmlFromGitHub(publicOrRepoPath: string): Promise<string | null> {
  if (!publicOrRepoPath) return null
  const trimmed = publicOrRepoPath.trim()
  if (trimmed.startsWith('<')) return trimmed

  const withoutPublic = trimmed.replace(/^\/?public\//, '/')
  const normalized = withoutPublic.startsWith('/') ? withoutPublic : '/' + withoutPublic
  const sep = normalized.includes('?') ? '&' : '?'
  const cacheBustUrl = normalized + sep + '_cb=' + Date.now()

  try {
    const staticRes = await fetch(cacheBustUrl, { cache: 'no-store' })
    const ct = staticRes.headers.get('content-type') || ''
    if (staticRes.ok && !ct.includes('application/json')) {
      const text = await staticRes.text()
      if (text && !text.includes('<div id="root"></div>')) {
        return text
      }
    }
  } catch {
    // Fall through to GitHub API if static asset is not yet deployed
  }

  try {
    const clean = normalized.replace(/^\/+/, '')
    const repoPath = clean.startsWith('public/') ? clean : 'public/' + clean
    const apiRes = await fetch('/api/github-storage?path=' + encodeURIComponent(repoPath) + '&_cb=' + Date.now(), {
      cache: 'no-store',
    })
    if (apiRes.ok) {
      const data = await apiRes.json().catch(() => null)
      if (typeof data?.content === 'string') return data.content
      if (typeof data?.html === 'string') return data.html
    }
  } catch {
    // Ignore fallback error
  }

  return null
}
