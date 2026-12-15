(() => {
  const panel = document.getElementById('qr');
  const target = document.getElementById('qr-target');
  const image = document.getElementById('qr-image');
  const download = document.getElementById('qr-download');
  const link = document.getElementById('qr-url');
  const platform = document.getElementById('qr-platform');
  const artist = document.getElementById('artist-name').textContent;
  const platformField = document.getElementById('qr-platform-field');
  const profile = { label: 'Artist profile', links: document.querySelectorAll('.streaming-links a') };
  const destinations = [
    profile,
    { label: 'Artist website', url: document.querySelector('link[rel="canonical"]').href },
    ...Array.from(document.querySelectorAll('.release'), release => ({
      label: release.querySelector('h3').textContent,
      links: release.querySelectorAll('.track-links a')
    }))
  ];
  for (const item of destinations) target.add(new Option(item.label));

  function updatePlatforms() {
    const { links } = destinations[target.selectedIndex];
    platformField.hidden = !links;
    if (!links) return;

    const previous = platform.value;
    platform.replaceChildren();
    for (const link of links) {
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
    const item = destinations[target.selectedIndex];
    if (item.url) return { title: artist, subtitle: item.label, url: item.url };

    const service = platform.selectedOptions[0];
    return {
      title: item === profile ? artist : item.label,
      subtitle: `${item === profile ? item.label : artist} · ${service.text}`,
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
