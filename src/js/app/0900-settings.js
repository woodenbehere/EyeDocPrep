/* Settings: the profile, the kind of eye doctor, the theme, backup and erase */
ACTIONS.settings = () => {
  const p = state.profile,
    y = schoolYearEnd(today());
  openSheet(
    'Settings',
    `${field('Name', input('name', p.name, 'required maxlength="60" autocomplete="name"'), 'Shown on every report')}
    <div class="two">${field('High school class of', input('grad', p.grad || y + 3, `type="number" inputmode="numeric" min="${y - 16}" max="${y + 5}" required`))}
    ${field(
      'Kind of eye doctor',
      select(
        'route',
        Object.entries(ROUTES).map(([k, r]) => [k, r.name]),
        p.route
      )
    )}</div>
    ${field('School', input('school', p.school, 'maxlength="80"'))}
    <div class="two">${field('Email', input('email', p.email, 'type="email" maxlength="80"'))}${field('Phone', input('phone', p.phone, 'type="tel" maxlength="30"'))}</div>
    ${field('Why eye care?', `<textarea name="why" rows="4" maxlength="900">${esc(p.why)}</textarea>`, 'In your own words. It opens the résumé and application packets.')}
    ${field(
      'Colors',
      select(
        'theme',
        [
          ['auto', 'Match the phone'],
          ['light', 'Light'],
          ['dark', 'Dark'],
        ],
        state.theme
      )
    )}
    ${formButtons('Save settings')}
    <hr><h3>Your data</h3><p class="muted small">Everything stays on this device. Nothing is sent anywhere. Back up often, and restore the file on a new phone.</p>
    <div class="stack"><button type="button" class="btn" data-act="backup">Save a backup file</button><button type="button" class="btn" data-act="restore">Restore from a backup</button><button type="button" class="btn quiet bad" data-act="eraseAll">Erase everything</button></div>`,
    v => {
      state.profile = {
        name: v.name.trim(),
        grad: +v.grad,
        route: v.route,
        school: v.school.trim(),
        email: v.email.trim(),
        phone: v.phone.trim(),
        why: v.why.trim(),
      };
      state.theme = v.theme;
      applyTheme();
      save();
      render();
    }
  );
};
ACTIONS.eraseAll = () =>
  ask(
    'Erase every grade, hour, card and achievement on this device? This cannot be undone. Save a backup first.',
    'Erase everything',
    () => {
      state = blankState();
      localStorage.removeItem(LS_KEY);
      applyTheme();
      closeSheet();
      go('home');
    }
  );
