// returns homepage html elements

export function homeLayout() {
  let container = document.querySelector("#content");

  let div = document.createElement("div");
  container.appendChild(div);

  const h1 = document.createElement("h1");
  h1.innerText = "The Seasonal Counter";

  container.appendChild(h1);

  let p = document.createElement("p");
  p.innerText =
    "At The Seasonal Counter, our philosophy is simple: celebrate local products and the rhythm of the seasons. We prioritize short supply chains, work closely with regional producers, and let nature guide our menu. Every dish is crafted to highlight the freshness of the ingredients, without unnecessary embellishment — an honest, generous cuisine.";
  container.appendChild(p);
  let p2 = document.createElement("p");
  p2.innerText =
    "Founded in 2015 by two lovers of gastronomy, the house began as a small neighborhood eatery. The quality of the products and the warm welcome quickly won over locals and visitors alike. Today, the Counter has grown while preserving the friendly spirit and artisanal know‑how of its early days.";
  container.appendChild(p2);
  let p3 = document.createElement("p");
  p3.innerText =
    "Our kitchen team, driven by curiosity and respect for culinary traditions,offers French‑inspired cuisine playing with textures and aromas.We provide vegetarian options and adapt our menu to special diets upon request — because good food should be accessible to everyone.";
  container.appendChild(p3)
  let p4 = document.createElement("p")
  p4.innerText = "Come visit us for a quick lunch, a dinner with friends, or a special occasion.We will be delighted to share with you the stories of our producers and the passion that goes into every plate. Reservations are recommended on evenings and weekends."
  container.appendChild(p4)
}
// need to delete before inserting nodes
