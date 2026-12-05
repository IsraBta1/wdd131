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
    const isSubmission = params.has("productName") && params.has("rating") && params.has("installDate");

    let reviewCount = Number(localStorage.getItem("reviewCount") || 0);

    if (isSubmission) {
        const submissionKey = `submitted:${window.location.search}`;

        if (!sessionStorage.getItem(submissionKey)) {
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

            reviewCount += 1;
            localStorage.setItem("reviewCount", reviewCount);
            sessionStorage.setItem(submissionKey, "true");

            const savedReviews = JSON.parse(localStorage.getItem("submittedReviews") || "[]");
            savedReviews.unshift(submittedReview);
            localStorage.setItem("submittedReviews", JSON.stringify(savedReviews.slice(0, 20)));
        }
    }

    reviewCountElement.textContent = reviewCount;

    const savedReviews = JSON.parse(localStorage.getItem("submittedReviews") || "[]");
    const displayedReview = isSubmission
        ? savedReviews[0]
        : savedReviews[0];

    if (displayedReview) {
        document.querySelector("#submittedProduct").textContent = displayedReview.product;
        document.querySelector("#submittedRating").textContent = `${displayedReview.rating} estrella(s)`;
        document.querySelector("#submittedInstallDate").textContent = displayedReview.installDate;
        document.querySelector("#submittedFeatures").textContent = displayedReview.features.join(", ") || "Ninguna seleccionada";
        document.querySelector("#submittedReview").textContent = displayedReview.reviewText;
        document.querySelector("#submittedUser").textContent = displayedReview.userName;
    }
}

const currentYearElement = document.querySelector("#currentyear");
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

const lastModifiedElement = document.querySelector("#lastModified");
if (lastModifiedElement) {
    lastModifiedElement.textContent += document.lastModified;
}

const reviewForm = document.querySelector("form[action='review.html']");

if (reviewForm) {
    reviewForm.addEventListener("submit", () => {
        const submittedAt = document.createElement("input");
        submittedAt.type = "hidden";
        submittedAt.name = "submittedAt";
        submittedAt.value = Date.now().toString();
        reviewForm.appendChild(submittedAt);
    });
}
