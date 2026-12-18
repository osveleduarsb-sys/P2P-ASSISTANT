/* =========================================
   P2P ASSISTANT
   Aplicación principal - Versión 0.1.0
   ========================================= */


/* CONFIGURACIÓN DE DEMOSTRACIÓN */

const demoData = {

    capital: {
        total: 1000,
        available: 300,
        reserve: 500,
        committed: 200
    },

    profit: {
        7: [12, 25, 19, 38, 32, 55, 70],
        30: [15, 22, 18, 35, 28, 48, 55, 42, 68, 75, 63, 90, 85, 105, 98],
        90: [10, 25, 20, 35, 40, 55, 48, 70, 85, 75, 95, 125]
    }

};


/* NAVEGACIÓN */

const navigationButtons = document.querySelectorAll(".nav-item");

const pages = document.querySelectorAll(".page-section");

const pageTitle = document.getElementById("pageTitle");

const breadcrumb = document.getElementById("breadcrumb");


const pageNames = {

    dashboard: "Panel principal",
    market: "Mercado P2P",
    ads: "Mis anuncios",
    orders: "Operaciones",
    capital: "Capital",
    statistics: "Estadísticas",
    settings: "Configuración",
    "bdt-alerts": "Alertas BDT"

};


function navigateTo(sectionId) {

    const targetPage = document.getElementById(sectionId);

    if (!targetPage) return;

    pages.forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    navigationButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.section === sectionId
        );

    });

    pageTitle.textContent = pageNames[sectionId];

    breadcrumb.textContent = pageNames[sectionId].toUpperCase();

    closeSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        navigateTo(button.dataset.section);

    });

});


/* BOTONES DE NAVEGACIÓN INTERNA */

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", () => {

        navigateTo(button.dataset.go);

    });

});


/* MENÚ MÓVIL */

const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menuToggle");


menuToggle.addEventListener("click", () => {

    sidebar.classList.toggle("open");

});


function closeSidebar() {

    sidebar.classList.remove("open");

}


document.addEventListener("click", event => {

    if (
        window.innerWidth <= 760 &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        closeSidebar();

    }

});


/* FECHA ACTUAL */

const currentDate = document.getElementById("currentDate");


function updateDate() {

    const now = new Date();

    currentDate.textContent = now.toLocaleDateString(
        "es-ES",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


updateDate();


/* GRÁFICO DE RENTABILIDAD */

let profitChart;


function createProfitChart(period = 7) {

    const canvas = document.getElementById("profitChart");

    if (!canvas) return;

    const values = demoData.profit[period];

    const labels = values.map((_, index) => {

        if (period === 7) {
            return ["L", "M", "X", "J", "V", "S", "D"][index];
        }

        return `P${index + 1}`;

    });


    if (profitChart) {

        profitChart.destroy();

    }


    const context = canvas.getContext("2d");

    const gradient = context.createLinearGradient(0, 0, 0, 220);

    gradient.addColorStop(0, "rgba(57,133,255,0.30)");

    gradient.addColorStop(1, "rgba(57,133,255,0.00)");


    profitChart = new Chart(context, {

        type: "line",

        data: {

            labels: labels,

            datasets: [{

                label: "Ganancias",

                data: values,

                borderColor: "#3985ff",

                backgroundColor: gradient,

                borderWidth: 2.5,

                fill: true,

                tension: 0.4,

                pointRadius: 3,

                pointHoverRadius: 6,

                pointBackgroundColor: "#65a4ff",

                pointBorderColor: "#101a2b",

                pointBorderWidth: 2

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    backgroundColor: "#142138",

                    titleColor: "#ffffff",

                    bodyColor: "#65a4ff",

                    padding: 12,

                    displayColors: false,

                    callbacks: {

                        label: context => `$${context.raw} USDT`

                    }

                }

            },

            scales: {

                x: {

                    grid: {
                        display: false
                    },

                    ticks: {
                        color: "#8291a8",
                        font: {
                            size: 9
                        }
                    }

                },

                y: {

                    beginAtZero: true,

                    grid: {
                        color: "#ffffff09"
                    },

                    ticks: {

                        color: "#8291a8",

                        font: {
                            size: 9
                        },

                        callback: value => `$${value}`

                    }

                }

            }

        }

    });

}


/* CAMBIAR PERIODO DEL GRÁFICO */

document.getElementById("profitPeriod").addEventListener("change", event => {

    createProfitChart(Number(event.target.value));

});


/* GRÁFICO DE DISTRIBUCIÓN */

function createDistributionChart() {

    const canvas = document.getElementById("distributionChart");

    if (!canvas) return;


    new Chart(canvas.getContext("2d"), {

        type: "doughnut",

        data: {

            labels: [
                "Disponible",
                "Reserva",
                "Comprometido"
            ],

            datasets: [{

                data: [
                    demoData.capital.available,
                    demoData.capital.reserve,
                    demoData.capital.committed
                ],

                backgroundColor: [
                    "#29d49a",
                    "#3985ff",
                    "#ffbd59"
                ],

                borderWidth: 0,

                hoverOffset: 7

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "78%",

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    backgroundColor: "#142138",

                    padding: 11,

                    callbacks: {

                        label: context =>
                            `${context.label}: ${context.raw} USDT`

                    }

                }

            }

        }

    });

}


/* NOTIFICACIONES */

const toast = document.getElementById("toast");

let toastTimer;


function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


document.getElementById("notificationButton").addEventListener("click", () => {

    showToast("No tienes nuevas notificaciones de demostración.");

});


/* CONTROL DE EMERGENCIA */

const emergencyButton = document.getElementById("emergencyButton");

const emergencyModal = document.getElementById("emergencyModal");

const cancelEmergency = document.getElementById("cancelEmergency");

const confirmEmergency = document.getElementById("confirmEmergency");


let operationsPaused = false;


emergencyButton.addEventListener("click", () => {

    if (operationsPaused) {

        showToast("Esta versión es una simulación. El sistema real aún no está conectado.");

        return;

    }

    emergencyModal.classList.add("show");

});


cancelEmergency.addEventListener("click", () => {

    emergencyModal.classList.remove("show");

});


confirmEmergency.addEventListener("click", () => {

    operationsPaused = true;

    emergencyModal.classList.remove("show");

    emergencyButton.textContent = "OPERACIONES PAUSADAS";

    emergencyButton.classList.add("paused");

    showToast("Simulación: autorización de nuevas operaciones pausada.");

});


/* CERRAR MODAL AL TOCAR FUERA */

emergencyModal.addEventListener("click", event => {

    if (event.target === emergencyModal) {

        emergencyModal.classList.remove("show");

    }

});


/* INICIALIZACIÓN */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof Chart === "undefined") {

        showToast("No se pudo cargar Chart.js. Revisa tu conexión a internet.");

        return;

    }

    createProfitChart(7);

    createDistributionChart();

    console.log("P2P ASSISTANT v0.1.0 iniciado correctamente.");

});

// Registrar Service Worker de P2P ASSISTANT
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(() => {
        console.log("P2P ASSISTANT: Service Worker activo.");
      })
      .catch((error) => {
        console.error("Error al registrar Service Worker:", error);
      });
  });
}

/* CENTRO DE ALERTAS BDT */
const BDT_API_BASE = "http://127.0.0.1:8000"; // En el teléfono se cambiará por la URL HTTPS del túnel.
let bdtLastSeenId = 0;
let bdtFirstLoad = true;

function escapeBDT(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[ch]));
}

async function loadBDTAlerts() {
    const list = document.getElementById("bdtAlertsList");
    const status = document.getElementById("bdtConnectionStatus");
    if (!list || !status) return;
    try {
        const response = await fetch(`${BDT_API_BASE}/api/bdt/alerts?limit=50`, { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        // El backend puede devolver directamente un arreglo o envolverlo en { value, Count }.
        const payload = await response.json();
        const alerts = Array.isArray(payload)
            ? payload
            : Array.isArray(payload?.value)
                ? payload.value
                : Array.isArray(payload?.items)
                    ? payload.items
                    : [];

        status.textContent = `● Servidor BDT conectado · ${alerts.length} alerta(s)`;
        status.classList.add("bdt-online");

        if (!alerts.length) {
            list.innerHTML = '<p class="bdt-empty">Todavía no se han recibido alertas.</p>';
            bdtFirstLoad = false;
            return;
        }

        const newest = Math.max(...alerts.map(a => Number(a.id) || 0));
        if (!bdtFirstLoad && newest > bdtLastSeenId && "Notification" in window && Notification.permission === "granted") {
            const fresh = alerts.filter(a => Number(a.id) > bdtLastSeenId);
            fresh.reverse().forEach(a => {
                const notificationTitle = a.title || "Alerta BDT";
                const notificationBody = `${a.topic || "BDT"}: ${a.message || "Nueva alerta recibida"}`;
                if ("serviceWorker" in navigator) {
                    navigator.serviceWorker.ready
                        .then(reg => reg.showNotification(notificationTitle, {
                            body: notificationBody,
                            tag: `bdt-${a.id}`,
                            icon: "./icons/icon-192.png",
                            data: { url: "./" }
                        }))
                        .catch(() => {});
                } else {
                    new Notification(notificationTitle, { body: notificationBody });
                }
            });
        }

        bdtLastSeenId = Math.max(bdtLastSeenId, newest);
        bdtFirstLoad = false;
        list.innerHTML = alerts.map(a => `<article class="bdt-alert-card level-${escapeBDT(String(a.level || "info").toLowerCase())}"><div class="bdt-alert-top"><strong>${escapeBDT(a.title || "Alerta BDT")}</strong><span>${escapeBDT(a.level || "INFO")}</span></div><p>${escapeBDT(a.message || "")}</p><small>${escapeBDT(a.topic || "Grupo BDT")} · ${escapeBDT(a.created_at ? new Date(a.created_at).toLocaleString() : "Fecha no disponible")}</small></article>`).join("");
    } catch (error) {
        status.textContent = "● Sin conexión con el backend local";
        status.classList.remove("bdt-online");
        if (list.innerHTML.includes("Cargando")) list.innerHTML = '<p class="bdt-empty">No se pudo conectar con el servidor. Comprueba que P2P ASSISTANT esté encendido.</p>';
        console.warn("BDT alerts:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("bdtRefreshButton")?.addEventListener("click", loadBDTAlerts);
    document.getElementById("bdtPermissionButton")?.addEventListener("click", async () => {
        if (!("Notification" in window)) { alert("Este navegador no admite notificaciones."); return; }
        const permission = await Notification.requestPermission();
        alert(permission === "granted" ? "Notificaciones activadas en este dispositivo." : "No se concedió permiso para notificaciones.");
    });
    loadBDTAlerts();
    setInterval(loadBDTAlerts, 5000);
});
