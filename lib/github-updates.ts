import Constants from 'expo-constants'

const RELEASE_URL = 'https://api.github.com/repos/ELMAURI87/MauriTube/releases/latest'
const REPOSITORY_URL = 'https://github.com/ELMAURI87/MauriTube'

export type MauriTubeRelease = {
  tagName: string
  name: string
  publishedAt: string | null
  notes: string
  assetName: string
  assetUrl: string
  assetSize: number
}

type GithubRelease = {
  tag_name: string
  name: string
  published_at: string | null
  body: string | null
  assets?: Array<{ name: string; browser_download_url: string; size: number }>
}

function platformAssetName() {
  const packageName = Constants.expoConfig?.android?.package
  return packageName === 'com.mauridev.mauritubetv' ? 'MauriTube-TV-AndroidTV.apk' : 'MauriTube-TV-mobile.apk'
}

export async function checkForMauriTubeUpdate(signal?: AbortSignal): Promise<MauriTubeRelease | null> {
  const response = await fetch(RELEASE_URL, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  })
  if (!response.ok) throw new Error(`GitHub releases returned HTTP ${response.status}`)

  const release = (await response.json()) as GithubRelease
  const assetName = platformAssetName()
  const asset = release.assets?.find((candidate) => candidate.name === assetName)
  if (!asset || !/^https:\/\/github\.com\/ELMAURI87\/MauriTube\/releases\/download\//.test(asset.browser_download_url)) {
    return null
  }

  const currentVersion = Constants.expoConfig?.version ?? '0.0.0'
  if (release.tag_name.replace(/^v/, '') === currentVersion) return null

  return {
    tagName: release.tag_name,
    name: release.name,
    publishedAt: release.published_at,
    notes: release.body ?? '',
    assetName,
    assetUrl: asset.browser_download_url,
    assetSize: asset.size,
  }
}

export function getMauriTubeReleaseUrl() {
  return REPOSITORY_URL + '/releases/latest'
}
