const menuItems = [
  {
    name: "American Classic Beef Burger",
    category: "burgers",
    price: 259,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/og-double-smash.jpg",
    description:
      "Grilled double beef patty, cheddar, tomato, lettuce, and signature sauce.",
  },
  {
    name: "Black Jack Chicken Burger",
    category: "burgers",
    price: 249,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/nashville-burger.jpg",
    description:
      "Spicy chicken breast with lettuce, mushroom, grilled onion, cheddar, and house sauce.",
  },
  {
    name: "Chicken Crunchy Burger",
    category: "burgers",
    price: 159,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/bacon-smash.jpg",
    description:
      "Crispy fried chicken breast with lettuce and signature sauce.",
  },
  {
    name: "Commando Chicken Burger",
    category: "burgers",
    price: 249,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/nashville-burger.jpg",
    description:
      "Southern-style fried chicken with coleslaw mayo, jalapeños, cheddar, and signature sauce.",
  },
  {
    name: "Fire House Beef Burger",
    category: "burgers",
    price: 279,
    tag: "Bestseller",
    veg: false,
    image: "images/og-double-smash.jpg",
    description:
      "Double beef patty with grilled mushrooms, pickled jalapeños, and house sauce.",
  },
  {
    name: "Herbivore Veg Burger",
    category: "burgers",
    price: 159,
    tag: "Vegetarian",
    veg: true,
    image: "images/truffle-mushroom.jpg",
    description:
      "Breaded vegetable patty with coleslaw, lettuce, and signature sauce.",
  },
  {
    name: "Chicken Popcorn",
    category: "starters",
    price: 150,
    tag: "Bestseller",
    veg: false,
    image: "images/nashville-tenders.jpg",
    description: "",
  },
  {
    name: "Peri Peri Chicken Strips",
    category: "starters",
    price: 259,
    tag: "Bestseller",
    veg: false,
    image: "images/smokin-wings.jpg",
    description: "Crispy fried chicken strips sprinkled with peri peri spices.",
  },
  {
    name: "Nashville Chicken Tenders",
    category: "starters",
    price: 309,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/nashville-tenders.jpg",
    description:
      "Southern-marinated chicken, deep fried and seasoned with Nashville spices.",
  },
  {
    name: "Peri Peri Fries",
    category: "starters",
    price: 169,
    tag: "Vegetarian",
    veg: true,
    image: "images/truffle-fries.jpg",
    description: "",
  },
  {
    name: "Nashville Fries Reloaded With Chicken",
    category: "starters",
    price: 349,
    tag: "Bestseller",
    veg: false,
    image: "images/brisket-fries.jpg",
    description:
      "Nashville-spiced fries topped with chicken, sauces, and crunchy flakes.",
  },
  {
    name: "Braised Brisket Beef Pizza (Medium)",
    category: "pizzas",
    price: 399,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/pizza.jpg",
    description:
      "Thin pizza crust topped with braised beef, pink sauce, and mozzarella.",
  },
  {
    name: "Nashville Chicken Pizza (Medium)",
    category: "pizzas",
    price: 399,
    tag: "Non-vegetarian",
    veg: false,
    image: "images/pizza.jpg",
    description:
      "Thin pizza crust topped with Southern fried chicken, Nashville sauce, and mozzarella.",
  },
  {
    name: "Pizza Margherita (Medium)",
    category: "pizzas",
    price: 399,
    tag: "Vegetarian",
    veg: true,
    image: "images/pizza.jpg",
    description: "Tomato sauce, mozzarella, and basil on a medium pizza crust.",
  },
  {
    name: "Nashville Chicken Wrap",
    category: "wraps",
    price: 179,
    tag: "Bestseller",
    veg: false,
    image: "images/chicken-wrap.jpg",
    description:
      "Nashville-marinated chicken, coleslaw, iceberg lettuce, and house sauces in a tortilla.",
  },
  {
    name: "Peri Peri Chicken Cheesy Wrap",
    category: "wraps",
    price: 169,
    tag: "Bestseller",
    veg: false,
    image: "images/chicken-wrap.jpg",
    description:
      "Peri peri chicken with lettuce, onion, cheddar, and house sauce in a tortilla.",
  },
  {
    name: "Veg Wrap",
    category: "wraps",
    price: 129,
    tag: "Vegetarian",
    veg: true,
    image: "images/chicken-wrap.jpg",
    description:
      "Veggie poppers, lettuce, jalapeños, onion, and tomato in a tortilla with signature sauce.",
  },
  {
    name: "Mango Punch",
    category: "drinks",
    price: 189,
    tag: "Beverage",
    veg: true,
    image: "images/passionfruit-mojito.jpg",
    description: "",
  },
  {
    name: "Pina Colada",
    category: "drinks",
    price: 189,
    tag: "Beverage",
    veg: true,
    image: "images/biscoff-shake.jpg",
    description: "",
  },
  {
    name: "Blue Lagoon",
    category: "drinks",
    price: 169,
    tag: "Beverage",
    veg: true,
    image: "images/cold-brew.jpg",
    description: "",
  },
];

const categoryNames = {
  burgers: "Burgers",
  starters: "Starters",
  pizzas: "Pizzas",
  wraps: "Wraps",
  drinks: "Drinks",
};
const money = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function setupMenu() {
  const grid = document.querySelector("#menu-grid");
  const search = document.querySelector("#menu-search");
  const count = document.querySelector("#menu-count");
  const empty = document.querySelector("#menu-empty");
  if (!grid || !search || !count || !empty) return;
  let category = "all";

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const results = menuItems.filter((item) => {
      const categoryMatch = category === "all" || item.category === category;
      const queryMatch =
        `${item.name} ${item.description} ${item.tag} ${categoryNames[item.category]}`
          .toLocaleLowerCase()
          .includes(query);
      return categoryMatch && queryMatch;
    });
    count.textContent = `${results.length} ${results.length === 1 ? "dish" : "dishes"}`;
    empty.hidden = results.length > 0;
    grid.innerHTML = results
      .map(
        (item) => `<article class="menu-item">
      <img class="menu-thumb" src="${item.image}" alt="" loading="lazy">
      <div class="menu-item-copy"><div class="menu-item-head"><h3>${item.name}</h3><span class="menu-label ${item.veg ? "veg" : "non-veg"}">${item.veg ? "Vegetarian" : "Non-vegetarian"}</span>${item.tag === "Bestseller" ? '<span class="menu-label bestseller">Bestseller</span>' : ""}</div>${item.description ? `<p>${item.description}</p>` : ""}</div>
      <span class="menu-price">₹${money.format(item.price)}</span>
    </article>`,
      )
      .join("");
  }

  document.querySelectorAll(".menu-tab").forEach((button) =>
    button.addEventListener("click", () => {
      category = button.dataset.category;
      document.querySelectorAll(".menu-tab").forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
      render();
    }),
  );
  search.addEventListener("input", render);
  render();
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;
  const label = toggle.querySelector(".sr-only");
  const setOpenState = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (label)
      label.textContent = open ? "Close navigation" : "Open navigation";
  };
  const close = () => {
    setOpenState(false);
  };
  toggle.addEventListener("click", () => {
    setOpenState(!nav.classList.contains("is-open"));
  });
  nav
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function setupScrollReveals() {
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const targets = document.querySelectorAll(
    ".pillar-grid article, .story-photos, .story-copy, .section-heading, .craft-grid article, .menu-controls, .menu-grid, .gallery-grid figure, .find-grid > *, .footer-main",
  );
  if (!targets.length) return;

  targets.forEach((target) => target.classList.add("motion-reveal"));
  document.body.classList.add("motion-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
  );
  targets.forEach((target) => observer.observe(target));
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
  setupMenu();
  setupNavigation();
  setupScrollReveals();
});
