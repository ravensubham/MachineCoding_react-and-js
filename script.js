document.addEventListener("DOMContentLoaded", function () {
  const app = document.querySelector(".app");

  let product = [];
  let page = 1;

  const fetchProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=100");
      const data = await response.json();

      if (data && data.products) {
        product = data.products;
        render();
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  function render() {
    app.innerHTML = ""; // clear previous render

    const productsContainer = document.createElement("div");
    productsContainer.classList.add("products");

    const pagination = document.createElement("div");
    pagination.classList.add("pagination");

    if (product.length > 0) {


      product.slice(page * 20 - 20, page * 20).forEach((prod) => {
        const productCard = document.createElement("div"); // ✅ FIX
        productCard.classList.add("product__single");

        productCard.innerHTML = `
          <img src="${prod.thumbnail}" alt="${prod.title}" />
          <span>${prod.title}</span>
        `;

        productsContainer.appendChild(productCard);
      });

         if (page > 1) {
        const prevButton = createPaginationButton("◀️", () => {
          selectPageHandler(page - 1);
        });
        pagination.appendChild(prevButton);
      }

      // display number buttons
      for (let i = 0; i < product.length / 10; i++) {
        const pageButton = createPaginationButton(
          i + 1,
          () => {
            selectPageHandler(i + 1);
          },
          page === i + 1
        );
        pagination.appendChild(pageButton);
      }

      if (page < product.length / 10) {
        const nextButton = createPaginationButton("▶️", () => {
          selectPageHandler(page + 1);
        });
        pagination.appendChild(nextButton);
      }
      
    
    }
    app.innerHTML = "";
    app.appendChild(pagination);
    app.appendChild(productsContainer);
  };

  const createPaginationButton = (text, clickHandler, isSelected = false) => {
    const button = document.createElement("button");
    button.textContent = text;
    button.addEventListener("click", clickHandler);
    if (isSelected) {
      button.classList.add("pagination__selected");
    }
    return button;
  };

  const selectPageHandler = (selectedPage) => {
    if (
      selectedPage >= 1 &&
      selectedPage <= product.length / 10 &&
      selectedPage !== page
    ) {
      page = selectedPage;
      render();
    }
  };
   
  fetchProducts();
});
    