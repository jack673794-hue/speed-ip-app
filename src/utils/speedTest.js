export async function testDownload(url) {
  const start = performance.now()
  const response = await fetch(url)
  const blob = await response.blob()
  const end = performance.now()
  const duration = (end - start) / 1000
  const bitsLoaded = blob.size * 8
  return (bitsLoaded / duration / 1024 / 1024).toFixed(2)
}
