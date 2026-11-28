// Configuración de Robloxito
const DOLLAR_RATE = 1640.79;
const TAX_PERCENTAGE = 19.82;

// Paquetes mostrados en Roblox
const packages = [
    { robux: 24000, usd: 199.99 },
    { robux: 11000, usd: 99.99 },
    { robux: 5250, usd: 49.99 },
    { robux: 3625, usd: 34.99 },
    { robux: 2000, usd: 19.99 },
    { robux: 1500, usd: 14.99 },
    { robux: 1000, usd: 9.99 },
    { robux: 500, usd: 4.99 }
];

const packagesContainer = document.getElementById("packages");

const moneyFormat = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

const numberFormat = new Intl.NumberFormat("es-AR");

let selectedIndex = 2;

// Crear las opciones de paquetes
function renderPackages() {
    packagesContainer.innerHTML = "";

    packages.forEach((pack, index) => {
        const button = document.createElement("button");

        button.className = "package";
        button.type = "button";

        if (index === selectedIndex) {
            button.classList.add("selected");
        }

        button.innerHTML = `
            <span class="robux">${numberFormat.format(pack.robux)} Robux</span>
            <span class="usd">${pack.usd.toFixed(2).replace(".", ",")} USD</span>
        `;

        button.addEventListener("click", () => {
            selectedIndex = index;
            renderPackages();
            calculatePrice();
        });

        packagesContainer.appendChild(button);
    });
}

// Calcular el precio final
function calculatePrice() {
    const selectedPack = packages[selectedIndex];

    const basePrice = selectedPack.usd * DOLLAR_RATE;
    const taxAmount = basePrice * (TAX_PERCENTAGE / 100);
    const finalPrice = basePrice + taxAmount;

    document.getElementById("selectedRobux").textContent =
        `${numberFormat.format(selectedPack.robux)} Robux`;

    document.getElementById("selectedUsd").textContent =
        `${selectedPack.usd.toFixed(2).replace(".", ",")} USD`;

    document.getElementById("dollarRate").textContent =
        moneyFormat.format(DOLLAR_RATE);

    document.getElementById("basePrice").textContent =
        moneyFormat.format(basePrice);

    document.getElementById("taxAmount").textContent =
        moneyFormat.format(taxAmount);

    document.getElementById("finalPrice").textContent =
        moneyFormat.format(finalPrice);
}

// Iniciar la página
renderPackages();
calculatePrice();