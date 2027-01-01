import { supabase } from '../services/supabase.js';

const giftsContainer = document.querySelector(
  '[data-gifts-list]',
);

const giftsStatus = document.querySelector(
  '[data-gifts-status]',
);

function formatPrice(price, currency = 'BRL') {
  if (price === null || price === undefined) {
    return 'Preço não informado';
  }

  const numericPrice = Number(price);

  if (Number.isNaN(numericPrice)) {
    return 'Preço não informado';
  }

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency,
  }).format(numericPrice);
}

function isValidUrl(value) {
  try {
    const url = new URL(value);

    return url.protocol === 'http:' ||
      url.protocol === 'https:';
  } catch {
    return false;
  }
}

function createGiftCard(gift) {
  const article = document.createElement('article');
  article.className = 'gift-card';

  if (gift.image_url && isValidUrl(gift.image_url)) {
    const image = document.createElement('img');

    image.className = 'gift-card__image';
    image.src = gift.image_url;
    image.alt = gift.name;
    image.loading = 'lazy';

    article.appendChild(image);
  }

  const content = document.createElement('div');
  content.className = 'gift-card__content';

  const title = document.createElement('h3');
  title.className = 'gift-card__title';
  title.textContent = gift.name;

  content.appendChild(title);

  if (gift.description) {
    const description = document.createElement('p');

    description.className = 'gift-card__description';
    description.textContent = gift.description;

    content.appendChild(description);
  }

  const price = document.createElement('p');
  price.className = 'gift-card__price';
  price.textContent = formatPrice(
    gift.price,
    gift.currency,
  );

  content.appendChild(price);

  if (gift.amazon_url && isValidUrl(gift.amazon_url)) {
    const link = document.createElement('a');

    link.className = 'button gift-card__link';
    link.href = gift.amazon_url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Ver na Amazon';

    content.appendChild(link);
  }

  article.appendChild(content);

  return article;
}

function showStatus(message, type = '') {
  if (!giftsStatus) {
    return;
  }

  giftsStatus.textContent = message;
  giftsStatus.dataset.status = type;
}

export async function loadGifts() {
  if (!giftsContainer) {
    console.warn(
      'Container da lista de presentes não encontrado.',
    );

    return;
  }

  showStatus('Carregando presentes...');

  const { data, error } = await supabase
    .from('gifts')
    .select(`
      id,
      amazon_url,
      name,
      image_url,
      description,
      price,
      currency
    `)
    .eq('is_published', true)
    .order('display_order', {
      ascending: true,
    })
    .order('created_at', {
      ascending: true,
    });

  if (error) {
    console.error(
      'Erro ao carregar a lista de presentes:',
      error,
    );

    showStatus(
      'Não foi possível carregar a lista de presentes.',
      'error',
    );

    return;
  }

  giftsContainer.replaceChildren();

  if (!data || data.length === 0) {
    showStatus(
      'Em breve adicionaremos os presentes.',
      'empty',
    );

    return;
  }

  data.forEach((gift) => {
    const card = createGiftCard(gift);

    giftsContainer.appendChild(card);
  });

  showStatus('');
}