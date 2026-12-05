const products = [
    { id: "fc-1888", name: "flux capacitor" },
    { id: "fc-2050", name: "power laces" },
    { id: "fs-1987", name: "time circuits" },
    { id: "ac-2000", name: "low voltage reactor" },
    { id: "jj-1969", name: "warp equalizer" }
];

const productSelect = document.querySelector("#productName");

if (productSelect) {
    products.forEach((product) => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    });
}


const reviewCountElement = document.querySelector("#reviewCount");

if (reviewCountElement) {
    const params = new URLSearchParams(window.location.search);
    const productSelectId = params.get("productName");
    const product = products.find((item) => item.id === productSelectId);

    const submittedReview = {
        product: product ? product.name : productSelectId || "No especificado",
        rating: params.get("rating") || "No especificado",
        installDate: params.get("installDate") || "No especificado",
        reviewText: params.get("reviewText") || "Sin comentario",
        userName: params.get("userName") || "Anónimo",
        features: [
            params.get("durability") ? "Durabilidad" : null,
            params.get("easeOfUse") ? "Facilidad de uso" : null,
            params.get("performance") ? "Rendimiento" : null,
            params.get("design") ? "Diseño" : null
        ].filter(Boolean)
    };

    let reviewCount = Number(localStorage.getItem("reviewCount") || 0);
    reviewCount += 1;
    localStorage.setItem("reviewCount", reviewCount);
    reviewCountElement.textContent = reviewCount;

    const savedReviews = JSON.parse(localStorage.getItem("submittedReviews") || "[]");
    savedReviews.unshift(submittedReview);
    localStorage.setItem("submittedReviews", JSON.stringify(savedReviews.slice(0, 20)));

    document.querySelector("#submittedProduct").textContent = submittedReview.product;
    document.querySelector("#submittedRating").textContent = `${submittedReview.rating} estrella(s)`;
    document.querySelector("#submittedInstallDate").textContent = submittedReview.installDate;
    document.querySelector("#submittedFeatures").textContent = submittedReview.features.join(", ") || "Ninguna seleccionada";
    document.querySelector("#submittedReview").textContent = submittedReview.reviewText;
    document.querySelector("#submittedUser").textContent = submittedReview.userName;
}

const currentYearElement = document.querySelector("#currentyear");
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

const lastModifiedElement = document.querySelector("#lastModified");
if (lastModifiedElement) {
    lastModifiedElement.textContent += document.lastModified;
}
