(() => {
  const panel = document.getElementById('qr');
  const target = document.getElementById('qr-target');
  const image = document.getElementById('qr-image');
  const download = document.getElementById('qr-download');
  const link = document.getElementById('qr-url');
  const platform = document.getElementById('qr-platform');
  const artist = document.getElementById('artist-name').textContent;
  const releases = [document.querySelector('.streaming-links'), ...document.querySelectorAll('.release')];
  for (const release of releases) {
    target.add(new Option(release.querySelector('h3')?.textContent || 'Artist profile'));
  }

  function updatePlatforms() {
    const previous = platform.value;
    platform.replaceChildren();
    const release = releases[target.selectedIndex];
    for (const link of release.querySelectorAll('a[href]')) {
      const name = link.title || link.querySelector('span').firstChild.textContent.trim();
      const alias = link.querySelector('small')?.textContent;
      const option = new Option(alias ? `${name} (${alias})` : name, name);
      option.dataset.url = link.href;
      platform.add(option);
      if (name === previous) option.selected = true;
    }
  }

  target.addEventListener('change', updatePlatforms);
  updatePlatforms();

  function destination() {
    const service = platform.selectedOptions[0];
    const profile = target.selectedIndex === 0;
    return {
      title: profile ? artist : target.value,
      subtitle: `${profile ? 'Artist profile' : artist} · ${service.text}`,
      url: service.dataset.url
    };
  }

  function render() {
    const { title, subtitle, url } = destination();
    document.getElementById('qr-title').textContent = title;
    document.getElementById('qr-subtitle').textContent = subtitle;
    // Give long URLs natural line breaks without changing the copied text.
    link.href = url;
    link.replaceChildren();
    for (const part of url.split(/(?=[/?&,])/)) {
      link.append(document.createElement('wbr'), part);
    }
    if (!window.qrcode) return;

    const code = qrcode(0, 'M');
    code.addData(url);
    code.make();

    // Render whole pixels with a four-module white border on each side.
    const cell = 24;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = (code.getModuleCount() + 8) * cell;
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.translate(4 * cell, 4 * cell);
    code.renderTo2dContext(context, cell);

    image.src = download.href = canvas.toDataURL();
    download.download = (title + '-' + subtitle).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png';
    download.hidden = false;
  }

  // Fetch the local encoder only when the panel is used.
  const encoder = document.createElement('script');
  encoder.src = 'assets/vendor/qrcode.js';
  encoder.onload = render;
  encoder.onerror = () => {
    image.alt = 'QR code unavailable. Use the link below.';
    encoder.remove();
  };
  panel.addEventListener('change', render);
  panel.addEventListener('toggle', () => {
    if (panel.open) {
      if (!encoder.isConnected) document.head.append(encoder);
      render();
      panel.scrollIntoView({ block: 'nearest' });
    } else if (location.hash === '#qr') {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
  });

  function openFromHash() {
    if (location.hash === '#qr') panel.open = true;
  }
  panel.hidden = false;
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
