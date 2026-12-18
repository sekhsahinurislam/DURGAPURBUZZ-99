/* Include this script in each tool that generates files. Set endpoint after deployment. */
window.DB_DOWNLOAD_ENDPOINT = window.DB_DOWNLOAD_ENDPOINT || 'https://durgapurbuzz-download.sekhsahinurislam.workers.dev';
window.dbDownloadFile = async function(blob, filename='download') {
  if (!(blob instanceof Blob)) throw new TypeError('Expected Blob');
  const endpoint = window.DB_DOWNLOAD_ENDPOINT;
  if (!endpoint) throw new Error('Download service not configured');
  if (!confirm('ফাইলটি ডাউনলোডের জন্য সাময়িকভাবে সার্ভারে পাঠানো হবে। চালিয়ে যাবেন?')) return;
  const response = await fetch(endpoint.replace(/\/$/,'')+'/upload', {method:'POST',headers:{'Content-Type':'application/octet-stream','X-Filename':encodeURIComponent(filename)},body:blob});
  if (!response.ok) throw new Error('Download service: '+response.status);
  const {url} = await response.json();
  const a=document.createElement('a'); a.href=url; a.download=filename; document.body.append(a); a.click(); a.remove();
};
