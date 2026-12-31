const owner = 'sanjay-purty'
const api = `https://api.github.com/users/${owner}/repos`

const cleanRepoUrl = (url = '') => url.replace(/\.git$/, '').replace(/\/$/, '').toLowerCase()

export async function fetchPublicRepos() {
  const repos = []
  for (let page = 1; ; page += 1) {
    const response = await fetch(`${api}?type=owner&sort=updated&per_page=100&page=${page}`, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
    })
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
    const batch = await response.json()
    repos.push(...batch.filter((repo) => repo && repo.private === false && !repo.disabled))
    if (batch.length < 100) break
  }
  return repos
}

export function getUnlistedRepos(repos, listedProjects) {
  const listed = new Set(listedProjects.map((project) => cleanRepoUrl(project.repo)).filter(Boolean))
  return repos.filter((repo) => !listed.has(cleanRepoUrl(repo.html_url)))
}

export function getReposNotRendered(repos, grid) {
  const rendered = new Set([...grid.querySelectorAll('a[href]')].map((link) => cleanRepoUrl(link.href)))
  return repos.filter((repo) => !rendered.has(cleanRepoUrl(repo.html_url)))
}

export function repoCover(repo) {
  const title = String(repo.name || 'GitHub project').slice(0, 36)
  const language = String(repo.language || 'Public repository').slice(0, 28)
  const description = String(repo.description || 'Explore this public repository').slice(0, 62)
  const hue = [...title].reduce((value, char) => (value * 31 + char.charCodeAt(0)) % 360, 0)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#08122c"/><stop offset="1" stop-color="hsl(${hue} 48% 23%)"/></linearGradient></defs><rect width="1200" height="675" rx="32" fill="url(#g)"/><circle cx="1030" cy="100" r="260" fill="hsl(${hue} 85% 60%)" opacity=".13"/><path d="M0 520 430 270l250 140 280-170 240 145v290H0z" fill="hsl(${hue} 70% 48%)" opacity=".12"/><text x="84" y="300" fill="#f3f7ff" font-family="Arial,sans-serif" font-size="74" font-weight="700">${escapeHtml(title)}</text><text x="88" y="372" fill="#39ff88" font-family="Arial,sans-serif" font-size="27" letter-spacing="5">${escapeHtml(language.toUpperCase())}</text><text x="88" y="540" fill="#c7d0e3" font-family="Arial,sans-serif" font-size="24">${escapeHtml(description)}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export function repoCategory(repo) {
  const topics = (repo.topics || []).map((topic) => topic.toLowerCase())
  if (topics.some((topic) => /mobile|android|ios|flutter/.test(topic))) return 'mobile'
  if (topics.some((topic) => /network|socket|tcp|udp/.test(topic))) return 'net'
  return 'web'
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char])
}
