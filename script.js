
/* =========================================
   DESCONÉCTA PARA RECONECTAR
   Animaciones de portada y experiencia
========================================= */

const heroCanvas = document.getElementById("particles");
const storyCanvas = document.getElementById("story-particles");

if (heroCanvas && storyCanvas) {
    const heroCtx = heroCanvas.getContext("2d");
    const storyCtx = storyCanvas.getContext("2d");

    const storySection = document.querySelector(".story");
    const storyContent = document.querySelector(".story-content");
    const storyNumber = document.getElementById("story-number");
    const storyTitle = document.getElementById("story-title");
    const storyDescription = document.getElementById("story-description");
    const storyCounter = document.getElementById("story-counter");
    const storyProgressBar = document.getElementById("story-progress-bar");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scenes = [
        {
            number: "01 — CONEXIÓN",
            title: "Siempre<br>conectados.",
            description: "Las pantallas forman parte de nuestra vida. Estudiamos, nos comunicamos y nos entretenemos a través de ellas.",
            formation: "phone",
            side: "left"
        },
        {
            number: "02 — ATENCIÓN",
            title: "Nuestra<br>atención importa.",
            description: "Estar conectados constantemente puede hacer que olvidemos algo importante: también necesitamos descansar.",
            formation: "eye",
            side: "right"
        },
        {
            number: "03 — MOVIMIENTO",
            title: "Volver a<br>movernos.",
            description: "Una pausa nos permite cambiar de ritmo, movernos suavemente y recuperar energía para continuar.",
            formation: "person",
            side: "left"
        },
        {
            number: "04 — EQUILIBRIO",
            title: "Reconectar<br>con lo importante.",
            description: "Desconectarse por unos minutos también es una forma de cuidar nuestra atención y bienestar.",
            formation: "balance",
            side: "right"
        }
    ];

    let width = 0;
    let height = 0;
    let heroParticles = [];
    let storyParticles = [];
    let scenePosition = 0;
    let currentSceneShown = -1;

    const PARTICLE_COUNT = 950;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const smoothStep = value => {
        value = clamp(value, 0, 1);
        return value * value * (3 - 2 * value);
    };
    const interpolate = (a, b, amount) => a + (b - a) * amount;

    function resizeCanvas(canvas, ctx) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { width: rect.width, height: rect.height };
    }

    /* PARTÍCULAS DE LA PORTADA */

    function createHeroParticles() {
        const size = resizeCanvas(heroCanvas, heroCtx);
        heroParticles = [];

        for (let i = 0; i < 100; i++) {
            heroParticles.push({
                x: Math.random() * size.width,
                y: Math.random() * size.height,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                radius: Math.random() * 2 + 1,
                alpha: Math.random() * 0.45 + 0.2
            });
        }
    }

    function animateHero() {
        const w = heroCanvas.clientWidth;
        const h = heroCanvas.clientHeight;
        heroCtx.clearRect(0, 0, w, h);

        heroParticles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > w) particle.vx *= -1;
            if (particle.y < 0 || particle.y > h) particle.vy *= -1;

            heroCtx.beginPath();
            heroCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            heroCtx.fillStyle = index % 5 === 0
                ? `rgba(242,166,90,${particle.alpha})`
                : `rgba(248,245,234,${particle.alpha})`;
            heroCtx.fill();

            for (let j = index + 1; j < heroParticles.length; j++) {
                const other = heroParticles[j];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.hypot(dx, dy);

                if (distance < 115) {
                    heroCtx.beginPath();
                    heroCtx.moveTo(particle.x, particle.y);
                    heroCtx.lineTo(other.x, other.y);
                    heroCtx.strokeStyle = `rgba(248,245,234,${0.12 * (1 - distance / 115)})`;
                    heroCtx.lineWidth = 0.6;
                    heroCtx.stroke();
                }
            }
        });

        requestAnimationFrame(animateHero);
    }

    /* FIGURAS FORMADAS POR PARTÍCULAS */

    function getFormationPoints(type) {
        const canvas = document.createElement("canvas");
        canvas.width = 500;
        canvas.height = 500;
        const ctx = canvas.getContext("2d");

        ctx.strokeStyle = "#ffffff";
        ctx.fillStyle = "#ffffff";
        ctx.lineWidth = 13;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (type === "phone") {
            ctx.beginPath();
            ctx.roundRect(175, 55, 150, 310, 25);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(250, 335, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(220, 85);
            ctx.lineTo(280, 85);
            ctx.stroke();
        }

        if (type === "eye") {
            ctx.beginPath();
            ctx.moveTo(65, 250);
            ctx.quadraticCurveTo(250, 75, 435, 250);
            ctx.quadraticCurveTo(250, 425, 65, 250);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(250, 250, 65, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(250, 250, 25, 0, Math.PI * 2);
            ctx.fill();
        }

        if (type === "person") {
            ctx.beginPath();
            ctx.arc(250, 105, 37, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(250, 145);
            ctx.lineTo(250, 280);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(250, 175);
            ctx.lineTo(175, 230);
            ctx.lineTo(130, 205);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(250, 175);
            ctx.lineTo(325, 205);
            ctx.lineTo(365, 165);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(250, 280);
            ctx.lineTo(185, 365);
            ctx.lineTo(125, 410);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(250, 280);
            ctx.lineTo(315, 345);
            ctx.lineTo(380, 385);
            ctx.stroke();
        }

        if (type === "balance") {
            ctx.beginPath();
            ctx.arc(250, 250, 155, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(250, 250, 105, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(250, 250, 48, 0, Math.PI * 2);
            ctx.fill();
            [[250, 70], [430, 250], [70, 250]].forEach(([x, y]) => {
                ctx.beginPath();
                ctx.arc(x, y, 10, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        const pixels = ctx.getImageData(0, 0, 500, 500);
        const points = [];

        for (let y = 0; y < 500; y += 5) {
            for (let x = 0; x < 500; x += 5) {
                const alpha = pixels.data[(y * 500 + x) * 4 + 3];
                if (alpha > 100) points.push({ x: x / 500 - 0.5, y: y / 500 - 0.5 });
            }
        }

        return points;
    }

    const formations = {
        phone: getFormationPoints("phone"),
        eye: getFormationPoints("eye"),
        person: getFormationPoints("person"),
        balance: getFormationPoints("balance")
    };

    /* POSICIONES Y PARTÍCULAS DE LAS CUATRO ESCENAS */

    function getSceneCenter(sceneIndex) {
        return {
            x: scenes[sceneIndex].side === "left" ? 0.73 : 0.27,
            y: 0.5
        };
    }

    function getTargetForParticle(index, sceneIndex) {
        const formation = formations[scenes[sceneIndex].formation];
        const point = formation[index % formation.length];
        const center = getSceneCenter(sceneIndex);
        const scale = Math.min(width, height, 760) * 0.78;

        return {
            x: center.x * width + point.x * scale,
            y: center.y * height + point.y * scale
        };
    }

    function createStoryParticles() {
        const size = resizeCanvas(storyCanvas, storyCtx);
        width = size.width;
        height = size.height;
        storyParticles = [];

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            storyParticles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.8 + 1,
                orange: Math.random() > 0.84
            });
        }
    }

    function updateStoryParticles(position) {
        const current = Math.min(Math.floor(position), scenes.length - 1);
        const next = Math.min(current + 1, scenes.length - 1);
        const progress = smoothStep(position - current);
        const speed = reduceMotion ? 1 : 0.075;

        storyParticles.forEach((particle, index) => {
            const start = getTargetForParticle(index, current);
            const end = getTargetForParticle(index, next);
            const expansion = Math.sin(progress * Math.PI);
            const spreadX = (particle.x < width / 2 ? -1 : 1) * expansion * 95;
            const spreadY = (particle.y < height / 2 ? -1 : 1) * expansion * 65;
            const targetX = interpolate(start.x, end.x, progress) + spreadX;
            const targetY = interpolate(start.y, end.y, progress) + spreadY;

            particle.x += (targetX - particle.x) * speed;
            particle.y += (targetY - particle.y) * speed;
        });
    }

    /* TEXTO, INDICADOR Y ALTERNANCIA DE LADOS */

    function updateStoryText(sceneIndex) {
        const scene = scenes[sceneIndex];

        storyNumber.textContent = scene.number;
        storyTitle.innerHTML = scene.title;
        storyDescription.textContent = scene.description;
        storyCounter.textContent = `0${sceneIndex + 1} / 0${scenes.length}`;
        storyProgressBar.style.width = `${((sceneIndex + 1) / scenes.length) * 100}%`;

        if (scene.side === "left") {
            storyContent.style.left = "8%";
            storyContent.style.right = "auto";
            storyContent.style.textAlign = "left";
        } else {
            storyContent.style.left = "auto";
            storyContent.style.right = "8%";
            storyContent.style.textAlign = "right";
        }
    }

    function updateScroll() {
        if (!storySection) return;

        const rect = storySection.getBoundingClientRect();
        const totalScroll = Math.max(1, storySection.offsetHeight - window.innerHeight);
        const traveled = clamp(-rect.top, 0, totalScroll);
        const progress = traveled / totalScroll;

        scenePosition = progress * (scenes.length - 1);

        const current = Math.min(Math.floor(scenePosition), scenes.length - 1);
        const next = Math.min(current + 1, scenes.length - 1);
        const transitionProgress = scenePosition - current;
        const nearestScene = transitionProgress >= 0.5 ? next : current;

        if (nearestScene !== currentSceneShown) {
            currentSceneShown = nearestScene;
            updateStoryText(nearestScene);
        }

        let opacity = 1;

        if (current !== next) {
            const fadeOut = 1 - smoothStep((transitionProgress - 0.08) / 0.25);
            const fadeIn = smoothStep((transitionProgress - 0.65) / 0.25);
            opacity = transitionProgress < 0.5 ? fadeOut : fadeIn;
        }

        storyContent.style.opacity = opacity;
    }

    function animateStory() {
        storyCtx.clearRect(0, 0, width, height);
        updateStoryParticles(scenePosition);

        storyParticles.forEach(particle => {
            storyCtx.beginPath();
            storyCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            storyCtx.fillStyle = particle.orange
                ? "rgba(242,166,90,0.95)"
                : "rgba(248,245,234,0.88)";
            storyCtx.fill();
        });

        requestAnimationFrame(animateStory);
    }

    function initialize() {
        createHeroParticles();
        createStoryParticles();
        updateStoryText(0);
        updateScroll();
        animateHero();
        animateStory();
    }

    window.addEventListener("scroll", updateScroll, { passive: true });

    window.addEventListener("resize", () => {
        createHeroParticles();
        createStoryParticles();
        updateScroll();
    });

    initialize();
}


/* =========================================
   SUPABASE
   ACCESO Y PROGRESO DEL ESTUDIANTE
========================================= */

const SUPABASE_URL = "https://xgkjqtiytgmthgvhrjgv.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ztygt0xPFsZ7-bVKq4h8_Q_nbEFVlyk";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);


/* ELEMENTOS DEL HTML */

const authContainer = document.getElementById("auth-container");
const dashboard = document.getElementById("student-dashboard");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

const showLoginButton = document.getElementById("show-login");
const showRegisterButton = document.getElementById("show-register");

const authMessage = document.getElementById("auth-message");
const forgotPasswordButton = document.getElementById("forgot-password");

const studentEmail = document.getElementById("student-email");
const logoutButton = document.getElementById("logout-button");

const todayTitle = document.getElementById("today-title");
const todayDescription = document.getElementById("today-description");
const markCompleteButton = document.getElementById("mark-complete");
const participationMessage = document.getElementById("participation-message");
const participationList = document.getElementById("participation-list");


/* FECHAS DE LAS CUATRO JORNADAS */

const campaignDays = [
    {
        dia: 1,
        fecha: "2026-12-17",
        nombre: "Relajación muscular",
        fechaTexto: "Jueves 17 de diciembre"
    },
    {
        dia: 2,
        fecha: "2026-12-18",
        nombre: "Descanso visual",
        fechaTexto: "Viernes 18 de diciembre"
    },
    {
        dia: 3,
        fecha: "2026-12-19",
        nombre: "Activación corporal",
        fechaTexto: "Sábado 19 de diciembre"
    },
    {
        dia: 4,
        fecha: "2026-12-20",
        nombre: "Relajación mental",
        fechaTexto: "Domingo 20 de diciembre"
    }
];

let currentUser = null;


/* OBTENER LA FECHA ACTUAL DE ECUADOR */

function getEcuadorDate() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Guayaquil",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const year = parts.find(part => part.type === "year").value;
    const month = parts.find(part => part.type === "month").value;
    const day = parts.find(part => part.type === "day").value;

    return `${year}-${month}-${day}`;
}


/* MENSAJES DE AUTENTICACIÓN */

function showAuthMessage(message, isError = false) {
    authMessage.textContent = message;
    authMessage.style.color = isError ? "#B23B32" : "";
}

function showParticipationMessage(message, isError = false) {
    participationMessage.textContent = message;
    participationMessage.style.color = isError ? "#B23B32" : "";
}


/* CAMBIAR ENTRE INICIO DE SESIÓN Y REGISTRO */

showLoginButton.addEventListener("click", () => {
    loginForm.hidden = false;
    registerForm.hidden = true;

    showLoginButton.classList.add("active");
    showRegisterButton.classList.remove("active");

    showAuthMessage("");
});

showRegisterButton.addEventListener("click", () => {
    loginForm.hidden = true;
    registerForm.hidden = false;

    showRegisterButton.classList.add("active");
    showLoginButton.classList.remove("active");

    showAuthMessage("");
});


/* CREAR CUENTA */

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password.length < 8) {
        showAuthMessage("La contraseña debe tener al menos 8 caracteres.", true);
        return;
    }

    if (password !== confirmPassword) {
        showAuthMessage("Las contraseñas no coinciden.", true);
        return;
    }

    const submitButton = registerForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Creando cuenta...";

    showAuthMessage("");

    try {
        const { data, error } = await db.auth.signUp({
            email,
            password
        });

        if (error) throw error;

        if (data.session) {
            showAuthMessage("¡Cuenta creada correctamente!");
        } else {
            showAuthMessage(
                "Cuenta creada. Si se solicita, revisa tu correo para confirmar el registro."
            );
        }

        registerForm.reset();

    } catch (error) {
        showAuthMessage(error.message || "No se pudo crear la cuenta.", true);
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Crear mi cuenta";
    }
});


/* INICIAR SESIÓN */

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    const submitButton = loginForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Ingresando...";

    showAuthMessage("");

    try {
        const { error } = await db.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        showAuthMessage("Inicio de sesión correcto.");

    } catch (error) {
        showAuthMessage(
            "No se pudo iniciar sesión. Comprueba tu correo y contraseña.",
            true
        );
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Iniciar sesión";
    }
});


/* RECUPERAR CONTRASEÑA */

forgotPasswordButton.addEventListener("click", async () => {
    const email = document.getElementById("login-email").value.trim();

    if (!email) {
        showAuthMessage(
            "Escribe tu correo electrónico para recuperar tu contraseña.",
            true
        );
        return;
    }

    showAuthMessage("Enviando solicitud...");

    try {
        const { error } = await db.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin
        });

        if (error) throw error;

        showAuthMessage(
            "Si el correo está registrado, recibirás instrucciones para recuperar tu contraseña."
        );

    } catch (error) {
        showAuthMessage("No se pudo enviar la solicitud. Inténtalo nuevamente.", true);
    }
});


/* CERRAR SESIÓN */

logoutButton.addEventListener("click", async () => {
    const { error } = await db.auth.signOut();

    if (error) {
        alert("No se pudo cerrar la sesión.");
    }
});


/* MOSTRAR U OCULTAR EL PANEL */

async function updateSession(user) {
    currentUser = user;

    if (user) {
        authContainer.hidden = true;
        dashboard.hidden = false;

        studentEmail.textContent = user.email || "";

        await loadParticipation();

    } else {
        authContainer.hidden = false;
        dashboard.hidden = true;

        studentEmail.textContent = "";
        participationList.innerHTML = "<p>Inicia sesión para consultar tu recorrido.</p>";
    }
}


/* CONSULTAR LAS PARTICIPACIONES DEL ESTUDIANTE */

async function loadParticipation() {
    if (!currentUser) return;

    participationList.innerHTML = "<p>Cargando tu recorrido...</p>";

    const { data, error } = await db
        .from("participaciones")
        .select("dia, fecha, registrado_en")
        .eq("usuario_id", currentUser.id)
        .order("dia", { ascending: true });

    if (error) {
        participationList.innerHTML =
            "<p>No se pudo cargar tu recorrido. Inténtalo nuevamente.</p>";

        console.error("Error al consultar participaciones:", error);
        return;
    }

    renderParticipation(data || []);
    updateToday(data || []);
}


/* MOSTRAR EL HISTORIAL */

function renderParticipation(records) {
    participationList.innerHTML = "";

    campaignDays.forEach(day => {
        const record = records.find(item => item.dia === day.dia);

        const item = document.createElement("div");
        item.className = "participation-item";

        const title = document.createElement("h4");
        title.textContent = `Día ${day.dia} · ${day.nombre}`;

        const date = document.createElement("p");
        date.textContent = day.fechaTexto;

        const status = document.createElement("span");

        if (record) {
            status.textContent = "✓ Participación registrada";
            status.className = "participation-complete";
        } else {
            status.textContent = "Pendiente";
            status.className = "participation-pending";
        }

        item.appendChild(title);
        item.appendChild(date);
        item.appendChild(status);

        participationList.appendChild(item);
    });
}


/* ACTUALIZAR LA JORNADA ACTUAL */

function updateToday(records) {
    const today = getEcuadorDate();

    const day = campaignDays.find(item => item.fecha === today);

    markCompleteButton.hidden = true;
    markCompleteButton.disabled = false;
    showParticipationMessage("");

    if (!day) {
        const firstDate = campaignDays[0].fecha;
        const lastDate = campaignDays[campaignDays.length - 1].fecha;

        if (today < firstDate) {
            todayTitle.textContent = "El reto aún no comienza.";
            todayDescription.textContent =
                "La primera jornada estará disponible el jueves 17 de diciembre de 2026.";
        } else if (today > lastDate) {
            todayTitle.textContent = "El reto ha finalizado.";
            todayDescription.textContent =
                "Puedes consultar aquí el recorrido y las jornadas que registraste.";
        } else {
            todayTitle.textContent = "No hay una jornada disponible.";
            todayDescription.textContent =
                "Consulta nuevamente durante las fechas del reto.";
        }

        return;
    }

    todayTitle.textContent = day.nombre;
    todayDescription.textContent =
        `${day.fechaTexto}. Cuando hayas realizado tu pausa, confirma tu participación.`;

    const alreadyCompleted = records.some(record => record.dia === day.dia);

    if (alreadyCompleted) {
        markCompleteButton.hidden = false;
        markCompleteButton.disabled = true;
        markCompleteButton.textContent = "Pausa registrada ✓";

        showParticipationMessage("¡Ya registraste tu participación de hoy!");
    } else {
        markCompleteButton.hidden = false;
        markCompleteButton.textContent = "Sí, realicé la pausa";
    }
}


/* REGISTRAR LA PAUSA DEL DÍA */

markCompleteButton.addEventListener("click", async () => {
    if (!currentUser) return;

    const today = getEcuadorDate();
    const day = campaignDays.find(item => item.fecha === today);

    if (!day) {
        showParticipationMessage(
            "No hay una jornada disponible para registrar hoy.",
            true
        );
        return;
    }

    markCompleteButton.disabled = true;
    markCompleteButton.textContent = "Registrando...";

    showParticipationMessage("");

    const { error } = await db
        .from("participaciones")
        .insert({
            usuario_id: currentUser.id,
            dia: day.dia,
            fecha: day.fecha
        });

    if (error) {
        console.error("Error al registrar participación:", error);

        if (error.code === "23505") {
            showParticipationMessage(
                "Tu participación de hoy ya estaba registrada."
            );
        } else {
            showParticipationMessage(
                "No se pudo registrar. Comprueba tu conexión e inténtalo nuevamente.",
                true
            );
        }

        await loadParticipation();
        return;
    }

    showParticipationMessage("¡Excelente! Tu participación quedó registrada.");

    await loadParticipation();
});


/* ESCUCHAR LOS CAMBIOS DE SESIÓN */

db.auth.onAuthStateChange((event, session) => {
    setTimeout(() => {
        updateSession(session?.user || null);
    }, 0);
});


/* COMPROBAR SI YA EXISTE UNA SESIÓN */

async function checkExistingSession() {
    const { data, error } = await db.auth.getSession();

    if (error) {
        console.error("No se pudo comprobar la sesión:", error);
        return;
    }

    await updateSession(data.session?.user || null);
}

checkExistingSession();
