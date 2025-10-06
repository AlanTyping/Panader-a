document.addEventListener('DOMContentLoaded', () => {
  const productContainer = document.querySelector('#productos .grid');
  const modal = document.createElement('div');
  modal.classList.add('fixed', 'inset-0', 'bg-black/50', 'z-50', 'hidden', 'flex', 'items-center', 'justify-center');
  modal.innerHTML = `
    <div class="bg-white dark:bg-background-dark rounded-lg shadow-lg p-8 max-w-2xl w-full relative flex flex-col items-center">
      <button class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">&times;</button>
      <div class="flex flex-col items-center gap-8">
        <img src="" alt="" class="w-1/2 rounded-lg">
        <div class="text-center">
          <h2 class="text-2xl font-bold"></h2>
          <p class="text-lg text-gray-500 dark:text-gray-400"></p>
          <p class="mt-4"></p>
        </div>
        <a id="whatsapp-button" href="" target="_blank" class="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold py-4 px-10 rounded-lg hover:bg-[#128C7E] transition-colors transform hover:scale-105 w-full sm:w-auto">
          <svg class="h-6 w-6" fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.459l-6.323 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.451-4.437-9.887-9.888-9.888-5.451 0-9.887 4.436-9.888 9.888 0 2.044.594 3.807 1.672 5.392l-1.146 4.155 4.272-1.119z"></path>
          </svg>
          <span>Comprar por WhatsApp</span>
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const closeModal = () => {
    modal.classList.add('hidden');
  };

  const openModal = (product) => {
    modal.querySelector('img').src = product.image;
    modal.querySelector('img').alt = product.name;
    modal.querySelector('h2').textContent = product.name;
    modal.querySelector('p').textContent = product.price;
    modal.querySelector('p:last-child').textContent = product.description;
    const whatsappButton = modal.querySelector('#whatsapp-button');
    const message = `Hola, estoy interesado en comprar el producto: ${product.name}`;
    whatsappButton.href = `https://wa.me/34912345678?text=${encodeURIComponent(message)}`;
    modal.classList.remove('hidden');
  };

  modal.querySelector('button').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  productContainer.innerHTML = '';
  products.forEach(product => {
    const productElement = document.createElement('div');
    productElement.classList.add('group', 'cursor-pointer');
    productElement.innerHTML = `
      <div class="aspect-square w-full overflow-hidden rounded-lg bg-background-light dark:bg-background-dark">
        <div class="h-full w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300" style="background-image: url(${product.image});"></div>
      </div>
      <div class="mt-4 text-center">
        <p class="text-base font-semibold">${product.name}</p>
        <p class="text-sm text-subtle-light dark:text-subtle-dark">${product.price}</p>
        <button class="text-sm text-primary hover:underline">Ver producto</button>
      </div>
    `;
    productElement.addEventListener('click', () => openModal(product));
    productContainer.appendChild(productElement);
  });
});
