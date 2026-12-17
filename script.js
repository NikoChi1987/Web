import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import * as THREE from "https://esm.sh/three@0.180.0";
import { OrbitControls } from "https://esm.sh/three@0.180.0/examples/jsm/controls/OrbitControls.js";

gsap.registerPlugin(ScrollTrigger);



const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

const loader = document.getElementById("loader");
const themeButton = document.getElementById("themeButton");

let previousButton = null;


// Открытие модального окна
document.querySelectorAll(".details-button").forEach(button => {
    button.addEventListener("click", () => {
        previousButton = button;

        const movieCard = button.closest(".movie-card");
        const movieDescription = movieCard.querySelector("p");

        modalTitle.textContent = button.dataset.movie;
        modalDescription.textContent = movieDescription.textContent;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        modalClose.focus();
    });
});


// Закрытие окна
function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    if (previousButton) {
        previousButton.focus();
    }
}

modalClose.addEventListener("click", closeModal);

// Закрытие Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
    }
});

// Закрытие на затемнённый фон
modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

// Переключение темы
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Индикатор загрузки
window.addEventListener("load", () => {
    loader.classList.add("hidden");
});


// GSAP - аним-я глав экрана

// Проверка настройки уменьш. движения
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {

    const heroTimeline = gsap.timeline();

    heroTimeline
        .from(".hero-label", {
            y: -30,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        })
        .from(".hero h1", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.5)"
        }, "-=0.2")
        .from(".hero p", {
            y: 30,
            opacity: 0,
            duration: 0.6
        }, "-=0.3")
        .from(".hero-button", {
            y: 25,
            opacity: 0,
            scale: 0.9,
            duration: 0.6
        }, "-=0.2");


    // GSAP -аним-я преимуществ

    gsap.from(".advantages h2", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: ".advantages",
            start: "top 80%",
            once: true
        }
    });

    gsap.from(".advantage-card", {
        opacity: 0,
        y: 35,
        duration: 0.7,
        stagger: 0.2,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: ".advantages-grid",
            start: "top 80%",
            once: true
        }
    });


    // GSAP - аним-я каталога

    gsap.from(".catalog h2", {
        x: -60,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: ".catalog",
            start: "top 80%",
            once: true
        }
    });

    gsap.from(".movie-card", {
        opacity: 0,
        y: 35,
        duration: 0.65,
        stagger: 0.15,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: ".movie-grid",
            start: "top 80%",
            once: true
        }
    });


    // GSAP аним-я контактов

    const contactsTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".contacts",
            start: "top 80%",
            once: true
        }
    });



contactsTimeline
    .from(".contacts h2", {
        y: 40,
           opacity: 0,
           duration: 0.7
    })
       .from(".contacts > p", {
           y: 30,
           opacity: 0,
           duration: 0.6
    }, "-=0.3")
       .from(".contacts-content p", {
           y: 25,
           opacity: 0,
           duration: 0.5,
           stagger: 0.15
    }, "-=0.2")
       .from(".back-to-top", {
           scale: 0.8,
           opacity: 0,
           duration: 0.5
    }, "-=0.2");
}



/* SVG */

const statisticsButtons = document.querySelectorAll(
    ".statistics-button"
);

const statisticsCards = document.querySelectorAll(
    ".statistics-card"
);

const statisticsStatus = document.getElementById(
    "statisticsStatus"
);

// Три набора демонстрационных данных
const statisticsData = [
    {
        name: "каталога",
        values: [
            { value: "9999", progress: 88 },
            { value: "98%", progress: 98 },
            { value: "76%", progress: 76 }
        ]
    },
    {
        name: "популярности",
        values: [
            { value: "8500", progress: 85 },
            { value: "95%", progress: 95 },
            { value: "89%", progress: 89 }
        ]
    },
    {
        name: "активности",
        values: [
            { value: "7200", progress: 72 },
            { value: "87%", progress: 87 },
            { value: "94%", progress: 94 }
        ]
    }
];

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// SVG-линии и круги
statisticsCards.forEach(card => {

    const line = card.querySelector(".metric-line");
    const circle = card.querySelector(".circle-progress");

    // Длина SVG-контура
    const lineLength = line.getTotalLength();

    line.style.strokeDasharray = lineLength;
    line.style.strokeDashoffset = lineLength;

    // Длина окружности
    const radius = Number(circle.getAttribute("r"));
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;

    circle.dataset.circumference = circumference;
});


// Обновление статистики
function updateStatistics(setIndex) {

    const selectedSet = statisticsData[setIndex];

    statisticsCards.forEach((card, index) => {

        const data = selectedSet.values[index];

        const line = card.querySelector(".metric-line");
        const circle = card.querySelector(".circle-progress");
        const number = card.querySelector(".metric-number");

        const circumference = Number(
            circle.dataset.circumference
        );

        const lineLength = line.getTotalLength();

        // Возвращение линий и кругов в исход. состояние
        line.style.transition = "none";
        circle.style.transition = "none";

        line.style.strokeDashoffset = lineLength;
        circle.style.strokeDashoffset = circumference;

        // Обнов. числ. знач.
        number.textContent = data.value;

        // Обнов. доступного описания
        card.querySelector(".statistics-svg").setAttribute(
            "aria-label",
            card.querySelector("h3").textContent +
            ": " + data.value
        );

        if (reducedMotion) {

            line.style.strokeDashoffset = 0;

            circle.style.strokeDashoffset =
                circumference * (1 - data.progress / 100);

        } else {

            requestAnimationFrame(() => {

                line.style.transition =
                    "stroke-dashoffset 1000ms ease";

                circle.style.transition =
                    "stroke-dashoffset 1200ms ease";

                line.style.strokeDashoffset = 0;

                circle.style.strokeDashoffset =
                    circumference * (1 - data.progress / 100);

            });
        }

    });

    // Обнов. актив. кнопки
    statisticsButtons.forEach((button, index) => {
        button.classList.toggle(
            "active",
            index === setIndex
        );
    });

    // Обнов. сообщения
    statisticsStatus.textContent =
        "Показана статистика " + selectedSet.name + ".";
}


// Обработчики кнопок
statisticsButtons.forEach(button => {

    button.addEventListener("click", () => {

        const setIndex = Number(button.dataset.set);

        updateStatistics(setIndex);

    });

});


// Первоначальная загрузка статистики
updateStatistics(0);



/* hree.js */

const threeCanvas = document.getElementById("threeCanvas");
const threeLoading = document.getElementById("threeLoading");
const threeStatus = document.getElementById("threeStatus");

if (threeCanvas) {
    try {
        // Создание сцены
        const threeScene = new THREE.Scene();

        // Создание перспектив. камеры
        const threeCamera = new THREE.PerspectiveCamera(
            60,
            threeCanvas.clientWidth / threeCanvas.clientHeight,
            0.1,
            100
        );

        threeCamera.position.set(0, 2, 8);

        // WebGL-рендерер
        const threeRenderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        threeRenderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 2)
        );

        threeRenderer.setSize(
            threeCanvas.clientWidth,
            threeCanvas.clientHeight
        );

        threeRenderer.outputColorSpace = THREE.SRGBColorSpace;

        threeCanvas.appendChild(threeRenderer.domElement);

        // Освещение
        const ambientLight = new THREE.AmbientLight(
            0xffffff,
            1.5
        );

        threeScene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(
            0xffffff,
            2
        );

        directionalLight.position.set(4, 6, 5);
        threeScene.add(directionalLight);

        const pointLight = new THREE.PointLight(
            0xffffff,
            15
        );

        pointLight.position.set(-4, 2, 3);
        threeScene.add(pointLight);

        // Создание общ. материала объектов
        const threeMaterial = new THREE.MeshStandardMaterial({
            color: document.getElementById("threeColor").value,
            metalness: 0.35,
            roughness: 0.3
        });

        // Группировка объект.
        const threeObjects = new THREE.Group();
        threeScene.add(threeObjects);

        // Сфера
        const sphereGeometry = new THREE.SphereGeometry(
            0.9,
            48,
            48
        );

        const sphere = new THREE.Mesh(
            sphereGeometry,
            threeMaterial
        );

        sphere.position.set(-2.2, 0, 0);
        threeObjects.add(sphere);

        // Тор
        const torusGeometry = new THREE.TorusGeometry(
            0.8,
            0.3,
            24,
            64
        );

        const torus = new THREE.Mesh(
            torusGeometry,
            threeMaterial
        );

        torus.position.set(0, 0, 0);
        threeObjects.add(torus);

        // Куб
        const boxGeometry = new THREE.BoxGeometry(
            1.4,
            1.4,
            1.4
        );

        const box = new THREE.Mesh(
            boxGeometry,
            threeMaterial
        );

        box.position.set(2.2, 0, 0);
        threeObjects.add(box);

        // Управ. камерой
        const threeControls = new OrbitControls(
            threeCamera,
            threeRenderer.domElement
        );

        threeControls.enableDamping = true;
        threeControls.dampingFactor = 0.05;
        threeControls.minDistance = 4;
        threeControls.maxDistance = 15;

        // Управ. кам.
        const speedInput = document.getElementById("threeSpeed");
        const speedValue = document.getElementById("threeSpeedValue");
        const colorInput = document.getElementById("threeColor");
        const pauseButton = document.getElementById("threePause");

        let threeSpeed = Number(speedInput.value);


        // Учёт системной настройки уменьшения движения
        let threePaused = prefersReducedMotion;
        

        // Надпись кнопки при первоначальной загрузке
        pauseButton.textContent = threePaused
            ? "Продолжить"
            : "Пауза";

        // Информирмация
        if (threePaused) {
            threeStatus.textContent =
                "Автоматическое вращение отключено согласно настройкам доступности.";
        }

        // Изменение скорости
        speedInput.addEventListener("input", () => {
            threeSpeed = Number(speedInput.value);
            speedValue.textContent = threeSpeed.toFixed(1);
        });

        // Изменение цвета всех объектов
        colorInput.addEventListener("input", () => {
            threeMaterial.color.set(colorInput.value);
        });

        // Остановка и запуск анимации
        pauseButton.addEventListener("click", () => {
            threePaused = !threePaused;

            pauseButton.textContent = threePaused
                ? "Продолжить"
                : "Пауза";

            threeStatus.textContent = threePaused
                ? "Вращение приостановлено."
                : "Вращение возобновлено.";
        });

        // Аним. с учётом времени между кадрами
        const threeClock = new THREE.Clock();

        threeRenderer.setAnimationLoop(() => {
            const delta = Math.min(threeClock.getDelta(), 0.05);

            if (!threePaused) {
                sphere.rotation.y += delta * threeSpeed;
                sphere.rotation.x += delta * threeSpeed * 0.5;

                torus.rotation.x += delta * threeSpeed;
                torus.rotation.y += delta * threeSpeed * 0.7;

                box.rotation.x += delta * threeSpeed * 0.8;
                box.rotation.y += delta * threeSpeed;
            }

            threeControls.update();
            threeRenderer.render(threeScene, threeCamera);
        });

        // Подстройка сцены под блок
        function resizeThreeScene() {
            const width = threeCanvas.clientWidth;
            const height = threeCanvas.clientHeight;

            if (!width || !height) {
                return;
            }

            threeCamera.aspect = width / height;
            threeCamera.updateProjectionMatrix();

            threeRenderer.setSize(width, height);
            threeRenderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 2)
            );
        }

        window.addEventListener("resize", resizeThreeScene);

        // Изменение разм. блока
        const threeResizeObserver = new ResizeObserver(
            resizeThreeScene
        );

        threeResizeObserver.observe(threeCanvas);

        // Загр. сцены
        if (threeLoading) {
            threeLoading.remove();
        }

        threeStatus.textContent = prefersReducedMotion
            ? "3D-сцена загружена. Вращение отключено согласно настройкам системы."
            : "3D-сцена успешно загружена.";

    } catch (error) {
        console.error("Ошибка создания 3D-сцены:", error);

        threeCanvas.innerHTML = `
            <p class="three-scene__loading">
                Не удалось запустить 3D-сцену.
                Проверь поддержку WebGL и подключение к интернету.
            </p>
        `;

        if (threeStatus) {
            threeStatus.textContent =
                "Ошибка загрузки 3D-сцены.";
        }
    }
}
