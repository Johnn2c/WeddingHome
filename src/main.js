import './styles/reset.css';
import './styles/variables.css';
import './styles/main.css';

console.log('main.js carregado');
console.log('Data:', weddingConfig.event.date);
console.log(
  'Contador:',
  document.querySelector('[data-countdown]'),
);

import { weddingConfig } from './data/wedding-config.js';
import { supabase } from './services/supabase.js';
import { initializeTabs } from './components/tabs.js';
import { loadGifts } from './components/gifts-list.js';


async function testSupabaseConnection() {
  const { data, error } = await supabase
    .from('gifts')
    .select('id, name, price, image_url')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Erro ao consultar presentes:', error);
    return;
  }

  console.log('Presentes encontrados:', data);
}

testSupabaseConnection();

function getElement(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    console.error(`Elemento não encontrado: ${selector}`);
  }

  return element;
}

function updatePageContent() {
  const coupleNameElement = getElement('[data-couple-name]');
  const heroMessageElement = getElement('[data-hero-message]');
  const eventDateElement = getElement('[data-event-date]');
  const storyTitleElement = getElement('[data-story-title]');
  const storyTextElement = getElement('[data-story-text]');
  const ceremonyLocationElement = getElement(
    '[data-ceremony-location]',
  );
  const partyLocationElement = getElement('[data-party-location]');
  const cityElements = document.querySelectorAll('[data-city]');
  const mapLinkElement = getElement('[data-map-link]');

  if (coupleNameElement) {
    coupleNameElement.textContent =
      weddingConfig.couple.displayName;
  }

  if (heroMessageElement) {
    heroMessageElement.textContent =
      weddingConfig.content.heroMessage;
  }

  if (eventDateElement) {
    eventDateElement.textContent =
      weddingConfig.event.dateLabel;
  }

  if (storyTitleElement) {
    storyTitleElement.textContent =
      weddingConfig.content.storyTitle;
  }

  if (storyTextElement) {
    storyTextElement.textContent =
      weddingConfig.content.storyText;
  }

  if (ceremonyLocationElement) {
    ceremonyLocationElement.textContent =
      weddingConfig.event.ceremonyLocation;
  }

  if (partyLocationElement) {
    partyLocationElement.textContent =
      weddingConfig.event.partyLocation;
  }

  cityElements.forEach((element) => {
    element.textContent = weddingConfig.event.city;
  });

  if (mapLinkElement) {
    mapLinkElement.href = weddingConfig.links.map;
  }
}

function updateCountdown() {
  const countdownElement = getElement('[data-countdown]');

  if (!countdownElement) {
    return;
  }

  const eventDate = new Date(weddingConfig.event.date);
  const currentDate = new Date();

  if (Number.isNaN(eventDate.getTime())) {
    countdownElement.textContent = 'Data do evento inválida.';

    console.error(
      'Data inválida:',
      weddingConfig.event.date,
    );

    return;
  }

  const difference =
    eventDate.getTime() - currentDate.getTime();

  if (difference <= 0) {
    countdownElement.textContent =
      'O grande dia chegou!';

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24),
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24,
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60,
  );

  const seconds = Math.floor(
    (difference / 1000) % 60,
  );

  countdownElement.textContent =
    `${days} dias, ` +
    `${hours} horas, ` +
    `${minutes} minutos e ` +
    `${seconds} segundos`;
}

async function initializePage() {
  updatePageContent();
  updateCountdown();
  initializeTabs();

  await loadGifts();

  setInterval(updateCountdown, 1000);
}

initializePage();