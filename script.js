// Menu responsive
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("active");
});

// Affichage conditionnel
document.getElementById("btnToggle").addEventListener("click", () => {
  const content = document.getElementById("extraContent");
  content.classList.toggle("hidden");
});

// Gestion du catalogue dynamique
const productList = document.getElementById("productList");
const addProductBtn = document.getElementById("addProduct");
const productNameInput = document.getElementById("productName");

addProductBtn.addEventListener("click", () => {
  const productName = productNameInput.value.trim();
  if (productName === "") {
    alert("Veuillez entrer le nom du produit !");
    return;
  }

  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.alignItems = "center";
  li.style.marginBottom = "5px";

  const span = document.createElement("span");
  span.textContent = productName;
  span.style.marginRight = "10px";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Supprimer";
  deleteBtn.style.backgroundColor = "red";
  deleteBtn.style.color = "white";
  deleteBtn.style.border = "none";
  deleteBtn.style.padding = "3px 6px";
  deleteBtn.style.cursor = "pointer";
  
  deleteBtn.addEventListener("click", () => li.remove());

  li.appendChild(span);
  li.appendChild(deleteBtn);
  productList.appendChild(li);

  productNameInput.value = ""; 
  productNameInput.focus();
});

// Formulaire interactif
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const feedback = document.getElementById("formMessage");

  if (name && email && message) {
    feedback.textContent = "✅ Message envoyé avec succès !";
    feedback.style.color = "green";
    e.target.reset();
  } else {
    feedback.textContent = "❌ Veuillez remplir tous les champs.";
    feedback.style.color = "red";
  }
});
