const liveChatBtn = document.getElementById("liveChatBtn");
const chatToast = document.getElementById("chatToast");
const toastClose = document.getElementById("toastClose");
const contactForm = document.querySelector(".contact-form");

let toastTimer;

function apiFetch(url, options) {
    const config = options || {};
    config.credentials = "same-origin";
    config.headers = config.headers || {};
    config.headers.Accept = "application/json";

    if (config.body && typeof config.body !== "string") {
        config.headers["Content-Type"] = "application/json";
        config.body = JSON.stringify(config.body);
    }

    return fetch(url, config).then((response) => {
        return response.json().then((data) => {
            if (!response.ok || data.success === false) {
                throw new Error(data.message || "Request failed.");
            }
            return data;
        });
    });
}

function showToast(message) {
    if (!chatToast) {
        return;
    }

    const toastText = chatToast.querySelector(".chat-toast__content p");

    if (toastText && message) {
        toastText.textContent = message;
    }

    chatToast.classList.add("is-visible");
    chatToast.setAttribute("aria-hidden", "false");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 4200);
}

function hideToast() {
    if (!chatToast) {
        return;
    }

    chatToast.classList.remove("is-visible");
    chatToast.setAttribute("aria-hidden", "true");
}

if (liveChatBtn) {
    liveChatBtn.addEventListener("click", () => {
        showToast("A support agent will reach out soon. For now, use WhatsApp or call for instant help.");
    });
}

if (toastClose) {
    toastClose.addEventListener("click", hideToast);
}

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(contactForm).entries());

        apiFetch("api/queries.php", {
            method: "POST",
            body: data
        })
            .then((result) => {
                contactForm.reset();
                showToast(result.message || "Thanks. Your travel inquiry has been received and our team will contact you soon.");
            })
            .catch((error) => {
                showToast(error.message || "Unable to send inquiry. Please check XAMPP Apache and MySQL.");
            });
    });
}
