import { projects } from './config/portfolio.js'
import { escapeHtml, fetchPublicRepos, getReposNotRendered, getUnlistedRepos, repoCategory, repoCover } from './lib/githubRepos.js'

const languageLabels = (repo) => [repo.language, ...(repo.topics || []).slice(0, 3)].filter(Boolean)

function makeCard(repo, compact = false) {
  const title = escapeHtml(repo.name)
  const description = escapeHtml(repo.description || 'Public GitHub repository. Open the repository to view its files and documentation.')
  const url = escapeHtml(repo.html_url)
  const category = repoCategory(repo)
  const tags = languageLabels(repo).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')
  const image = repoCover(repo)

  if (compact) {
    const card = document.createElement('a')
    card.className = 'proj repo-project-card'
    card.href = repo.html_url
    card.target = '_blank'
    card.rel = 'noopener noreferrer'
    card.setAttribute('aria-label', `Open public GitHub repository ${repo.name}`)
    card.innerHTML = `<img src="${image}" alt="Generated cover for ${title}" style="width:64px;height:64px;object-fit:cover;border-radius:10px"><h3>${title}</h3><small>${description}</small><span class="vp">Open repository <span aria-hidden="true">↗</span></span>`
    return card
  }

  const card = document.createElement('article')
  card.className = 'p github-repo-card'
  card.dataset.id = `github-${repo.id}`
  card.dataset.t = category
  card.innerHTML = `<div class="sw"><span class="badge">PUBLIC REPO</span><div class="shot"><span class="live"><i></i>GitHub repository</span><img src="${image}" alt="Generated cover for ${title}" loading="lazy"></div></div><div class="info"><h3>${title}</h3><div class="sub">${escapeHtml(repo.language || 'Public repository')}</div><p class="desc">${description}</p><div class="tech">${tags}</div><div class="acts"><a class="vd" href="${url}" target="_blank" rel="noopener noreferrer">Open repository <span>↗</span></a><a class="gh" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${title} on GitHub">GitHub</a></div></div>`
  return card
}

function addToProjectsPage(repos) {
  const grid = document.querySelector('#ppGrid')
  if (!grid) return false

  const cards = repos.map((repo) => {
    const title = escapeHtml(repo.name)
    const description = escapeHtml(repo.description || 'Public GitHub repository. Open the repository to explore its files and documentation.')
    const url = escapeHtml(repo.html_url)
    const category = repoCategory(repo)
    const label = { web: 'WEB APP', mobile: 'MOBILE APP', net: 'NETWORKING' }[category]
    const color = { web: '#ffa63d', mobile: '#35e0ff', net: '#b77bff' }[category]
    const tags = [repo.language, ...(repo.topics || []).slice(0, 3)].filter(Boolean).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')
    const card = document.createElement('article')
    card.className = 'pcard github-repo-card'
    card.dataset.cat = category
    card.style.setProperty('--cc', color)
    card.innerHTML = `<span class="pill-cat">${label}</span><div class="pimg"><img class="repo-cover" src="${repoCover(repo)}" alt="Generated cover for ${title}" loading="lazy"></div><h3>${title}</h3><div class="psub">${escapeHtml(repo.language || 'Public repository')}</div><p class="pdesc">${description}</p><div class="ptags">${tags}</div><div class="pact"><a class="gh" href="${url}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></div>`
    return card
  })
  cards.forEach((card) => grid.append(card))
  const count = document.querySelector('#ppCount')
  const syncCards = () => {
    const filter = document.querySelector('.ppbar button.on')?.dataset.f || 'all'
    const total = [...grid.children].reduce((shown, card) => {
      if (!card.classList.contains('github-repo-card')) return shown + (card.hidden ? 0 : 1)
      card.hidden = filter !== 'all' && card.dataset.cat !== filter
      return shown + (card.hidden ? 0 : 1)
    }, 0)
    if (count) count.textContent = `${total} project${total === 1 ? '' : 's'} found`
  }
  document.querySelector('.ppbar')?.addEventListener('click', () => queueMicrotask(syncCards))
  syncCards()
  return true
}

function addToHomeProjects(repos) {
  const grid = document.querySelector('#projGrid')
  if (!grid) return
  const more = [...grid.querySelectorAll('a.proj')].find((link) => link.href.includes('github.com/sanjay-purty'))
  repos.map((repo) => makeCard(repo, true)).forEach((card) => grid.insertBefore(card, more || null))
}

let reposPromise
const mountedRoots = new WeakSet()

async function start() {
  const grid = document.querySelector('#ppGrid')
  const legacyGrid = document.querySelector('#grid')
  const homeGrid = document.querySelector('#projGrid')
  const root = grid || legacyGrid || homeGrid
  if (!root || mountedRoots.has(root)) return
  mountedRoots.add(root)
  try {
    reposPromise ||= fetchPublicRepos()
    const publicRepos = await reposPromise
    const newRepos = grid ? getReposNotRendered(publicRepos, grid) : getUnlistedRepos(publicRepos, projects)
    if (grid || legacyGrid) addToProjectsPage(newRepos)
    else addToHomeProjects(newRepos)
  } catch (error) {
    console.warn('Could not load public GitHub repositories.', error)
  }
}

start()
new MutationObserver(() => start()).observe(document.body, { childList: true, subtree: true })
