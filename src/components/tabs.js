const tabButtons = Array.from(
  document.querySelectorAll('[data-tab-button]'),
);

const tabPanels = Array.from(
  document.querySelectorAll('[data-tab-panel]'),
);

function activateTab(tabName, moveFocus = false) {
  tabButtons.forEach((button) => {
    const isActive =
      button.dataset.tabButton === tabName;

    button.classList.toggle('is-active', isActive);
    button.setAttribute(
      'aria-selected',
      String(isActive),
    );

    button.tabIndex = isActive ? 0 : -1;

    if (isActive && moveFocus) {
      button.focus();
    }
  });

  tabPanels.forEach((panel) => {
    const isActive =
      panel.dataset.tabPanel === tabName;

    panel.hidden = !isActive;
  });
}

function initializeTabs() {
  if (tabButtons.length === 0 || tabPanels.length === 0) {
    console.warn('Nenhuma aba foi encontrada.');
    return;
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      activateTab(button.dataset.tabButton);
    });

    button.addEventListener('keydown', (event) => {
      let nextIndex = index;

      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabButtons.length;
      }

      if (event.key === 'ArrowLeft') {
        nextIndex =
          (index - 1 + tabButtons.length) %
          tabButtons.length;
      }

      if (event.key === 'Home') {
        nextIndex = 0;
      }

      if (event.key === 'End') {
        nextIndex = tabButtons.length - 1;
      }

      if (nextIndex !== index) {
        event.preventDefault();

        const nextButton = tabButtons[nextIndex];

        activateTab(
          nextButton.dataset.tabButton,
          true,
        );
      }
    });
  });

  activateTab('home');
}

export { initializeTabs };