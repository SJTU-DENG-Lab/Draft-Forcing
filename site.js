const tabList = document.getElementById('demo-tabs');
const tabs = Array.from(tabList.querySelectorAll('button'));
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectDemo(index, focus) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
    if (!selected) panels[position].querySelector('video').pause();
  });

  if (focus) tabs[index].focus();
}

tabList.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);

  tab.addEventListener('click', () => selectDemo(index, false));
  tab.addEventListener('keydown', event => {
    const nextTab = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (nextTab === undefined) return;
    event.preventDefault();
    selectDemo(nextTab, true);
  });
});
selectDemo(0, false);
tabList.hidden = false;

const videos = [...document.querySelectorAll('video')];
videos.forEach(video => {
  video.addEventListener('play', () => {
    videos.forEach(other => {
      if (other !== video) other.pause();
    });
  });
});

if (navigator.clipboard) {
  const status = document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach(button => {
    const label = button.textContent;
    const content = document.getElementById(button.dataset.copy);
    let resetLabel;

    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(content.textContent.trim());
        button.textContent = 'Copied';
        status.textContent = 'Copied to clipboard.';
      } catch {
        button.textContent = 'Copy failed';
        status.textContent = 'Could not copy. Select the text to copy it.';
      }

      window.clearTimeout(resetLabel);
      resetLabel = window.setTimeout(() => {
        button.textContent = label;
        status.textContent = '';
      }, 1800);
    });
  });
}
