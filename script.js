let products = [];
let categorySelected = "";

const renderCategoryFilters = (prods) => {
  let categories = prods.map((p) => p.category);
  const categoriesSet = new Set(categories);
  categories = [...categoriesSet];

  const categoriesHtml = categories.map((c) => {
    return `
      <button
        type="button"
        class="filter-button p-2 bg-gray-300 hover:bg-gray-400 text-black cursor-pointer rounded"
        data-category="${c}"
      >
        ${c}
      </button>
    `
  }).join('');

  document.getElementById('filter-buttons-container').innerHTML = categoriesHtml;
}

const renderProducts = (prods) => {
  const productsHtml = prods.map((p) => {
    return `
      <h2 data-product-id="${p.id}">${p.title}</h2>
    `;
  });

  document.getElementById('products-container').innerHTML = productsHtml.join('');
}

fetch('https://dummyjson.com/products')
  .then(res => res.json())
  .then((prods) => {
    products = prods.products;

    renderProducts(products);
    renderCategoryFilters(products);
  });

document.getElementById('filter-buttons-container').addEventListener('click', (event) => {
  const btn = event.target;

  const { category } = btn.dataset;

  if (categorySelected === category) return;

  categorySelected = category;

  // 1. Make all button look like default
  document.querySelectorAll('#filter-buttons-container button').forEach((b) => {
    // remove the selected styles
    b.classList.remove('bg-blue-300', 'hover:bg-blue-400');

    // add the default styles
    b.classList.add('bg-gray-300', 'hover:bg-gray-400');
  });

  // 2. Add selected styling to the currently clicked button
  btn.classList.remove('bg-gray-300', 'hover:bg-gray-400');
  btn.classList.add('bg-blue-300', 'hover:bg-blue-400');

  const newProducts = products.filter((p) => p.category === category);

  renderProducts(newProducts);
});
