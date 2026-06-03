function initSettings() {
  renderSettingsView();
}

function renderSettingsSwatches() {}

function renderSettingsView() {
  const root = qs('#view-settings');
  const sound = JSON.parse(localStorage.getItem('scp_sound') || 'true');
  const notify = JSON.parse(localStorage.getItem('scp_notify') || 'true');

  root.innerHTML = `
    <div class="view-panel">
      <div class="glass section-card">
        <div class="section-head">
          <h3>Themes</h3>
          <span>Choose your style</span>
        </div>
        <div class="row two">
          <button class="action-btn secondary" data-theme-set="dark">Dark</button>
          <button class="action-btn secondary" data-theme-set="light">Light</button>
        </div>
        <div class="row two" style="margin-top:10px">
          <button class="action-btn secondary" data-theme-set="blue">Blue</button>
          <button class="action-btn secondary" data-theme-set="purple">Purple</button>
        </div>
      </div>

      <div class="glass section-card">
        <div class="section-head">
          <h3>Preferences</h3>
          <span>Sound and notifications</span>
        </div>
        <div class="row two">
          <button class="action-btn secondary" id="soundToggle">${sound ? 'Sound: On' : 'Sound: Off'}</button>
          <button class="action-btn secondary" id="notifyToggle">${notify ? 'Notifications: On' : 'Notifications: Off'}</button>
        </div>
      </div>

      <div class="glass section-card">
        <div class="section-head">
          <h3>Reset Data</h3>
          <span>Use carefully</span>
        </div>
        <button class="action-btn danger" id="resetAll">Reset All Data</button>
      </div>
    </div>
  `;

  qs('#view-settings').onclick = settingsActions;
}

function settingsActions(e) {
  if (e.target.dataset.themeSet) {
    setTheme(e.target.dataset.themeSet);
  }

  if (e.target.id === 'soundToggle') {
    const v = !(JSON.parse(localStorage.getItem('scp_sound') || 'true'));
    localStorage.setItem('scp_sound', JSON.stringify(v));
    e.target.textContent = `Sound: ${v ? 'On' : 'Off'}`;
  }

  if (e.target.id === 'notifyToggle') {
    const v = !(JSON.parse(localStorage.getItem('scp_notify') || 'true'));
    localStorage.setItem('scp_notify', JSON.stringify(v));
    e.target.textContent = `Notifications: ${v ? 'On' : 'Off'}`;
  }

  if (e.target.id === 'resetAll') {
    if (confirm('Reset all saved data?')) {
      Object.keys(localStorage).forEach(k => {
        if (k.startsWith('scp_')) localStorage.removeItem(k);
      });
      location.reload();
    }
  }
}