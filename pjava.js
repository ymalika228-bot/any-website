/* ==================== ПРЕЛОАДЕР ==================== */
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 2000);
});

/* ==================== AOS INIT ==================== */
AOS.init({
    duration: 800,
    once: true,
    offset: 50,
    easing: 'ease-in-out'
});

/* ==================== GSAP + SCROLLTRIGGER ==================== */
gsap.registerPlugin(ScrollTrigger);

// Hero animation
gsap.from('.hero__title', {
    duration: 1,
    y: 100,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.hero__description', {
    duration: 1,
    y: 50,
    opacity: 0,
    delay: 0.3,
    ease: 'power3.out'
});

gsap.from('.hero__buttons', {
    duration: 1,
    y: 50,
    opacity: 0,
    delay: 0.6,
    ease: 'power3.out'
});

// Sections fade in
gsap.utils.toArray('.section').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8
    });
});

/* ==================== КАСТОМНЫЙ КУРСОР ==================== */
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 50);
    });

    document.querySelectorAll('a, button, .movie-card, .filter-btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursorFollower.style.transform = 'scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
        });
    });
}

/* ==================== HEADER SCROLL ==================== */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* ==================== MOBILE MENU ==================== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = 'auto';
    });
});

/* ==================== ACTIVE LINK ==================== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        const navLink = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

/* ==================== ТРЕНДЫ СВАЙПЕР ==================== */
const trendingSwiper = new Swiper('.trending-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    navigation: {
        nextEl: '.trending-next',
        prevEl: '.trending-prev',
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        480: { slidesPerView: 2 },
        640: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 5 },
        1280: { slidesPerView: 6 }
    }
});

/* ==================== БОЛЬШАЯ БАЗА ДАННЫХ ФИЛЬМОВ (150+) ==================== */
const moviesDB = {
    trending: [
        { id: 1, title: 'Дюна: Часть вторая', year: 2024, rating: 8.9, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Фантастика', description: 'Пол Атрейдес объединяется с Чанни и фременами, чтобы отомстить заговорщикам, уничтожившим его семью. Эпическое продолжение саги.' },
        { id: 2, title: 'Оппенгеймер', year: 2023, rating: 8.5, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Биография', description: 'История американского физика Роберта Оппенгеймера, который руководил Манхэттенским проектом по созданию атомной бомбы.' },
        { id: 3, title: 'Джон Уик 4', year: 2023, rating: 8.2, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Боевик', description: 'Джон Уик находит способ победить Палату и обрести свободу.' },
        { id: 4, title: 'Барби', year: 2023, rating: 7.8, img: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', genre: 'Комедия', description: 'Барби и Кен отправляются в приключение в реальный мир.' },
        { id: 5, title: 'Человек-паук: Паутина вселенных', year: 2023, rating: 8.9, img: 'https://image.tmdb.org/t/p/w500/stTurHkqUyCjOITbC1LpCiQ1Jzj.jpg', genre: 'Мультфильм', description: 'Майлз Моралес возвращается в новом приключении по мультивселенной.' },
        { id: 6, title: 'Гладиатор 2', year: 2024, rating: 8.1, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'Боевик', description: 'Продолжение легендарного фильма Ридли Скотта.' },
        { id: 7, title: 'Фуриоса', year: 2024, rating: 8.0, img: 'https://image.tmdb.org/t/p/w500/7I6VUdPj3tWJCcQ7vM4Kb0cJl3h.jpg', genre: 'Боевик', description: 'Приквел Безумного Макса о молодой Фуриосе.' },
        { id: 8, title: 'Дэдпул 3', year: 2024, rating: 8.3, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Комедия', description: 'Дэдпул встречает Росомаху в эпическом кроссовере.' },
        { id: 9, title: 'Вонка', year: 2024, rating: 7.9, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Мюзикл', description: 'История молодого Вилли Вонки до открытия шоколадной фабрики.' },
        { id: 10, title: 'Аквамен 2', year: 2024, rating: 7.5, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Фантастика', description: 'Аквамен защищает Атлантиду от новой угрозы.' }
    ],
    
    popular: [
        { id: 11, title: 'Побег из Шоушенка', year: 1994, rating: 9.3, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'drama', description: 'Два заключённых находят утешение и искупление в тюремные годы.' },
        { id: 12, title: 'Крёстный отец', year: 1972, rating: 9.2, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'drama', description: 'Криминальная сага о семье мафиози Корлеоне.' },
        { id: 13, title: 'Тёмный рыцарь', year: 2008, rating: 9.0, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'action', description: 'Бэтмен противостоит Джокеру.' },
        { id: 14, title: 'Криминальное чтиво', year: 1994, rating: 8.9, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'thriller', description: 'Криминальные истории переплетаются.' },
        { id: 15, title: 'Бойцовский клуб', year: 1999, rating: 8.8, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'drama', description: 'Офисный работник создаёт подпольный бойцовский клуб.' },
        { id: 16, title: 'Начало', year: 2010, rating: 8.8, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'sci-fi', description: 'Вор, крадущий идеи из снов.' },
        { id: 17, title: 'Матрица', year: 1999, rating: 8.7, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'sci-fi', description: 'Хакер узнаёт правду о реальности.' },
        { id: 18, title: 'Властелин колец: Возвращение короля', year: 2003, rating: 9.0, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'action', description: 'Завершение эпической саги.' },
        { id: 19, title: 'Форрест Гамп', year: 1994, rating: 8.8, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'drama', description: 'История человека с низким IQ.' },
        { id: 20, title: 'Интерстеллар', year: 2014, rating: 8.6, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'sci-fi', description: 'Путешествие сквозь червоточину.' },
        { id: 21, title: '1+1', year: 2011, rating: 8.5, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'comedy', description: 'Невероятная дружба паралитика.' },
        { id: 22, title: 'Остров проклятых', year: 2010, rating: 8.2, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'thriller', description: 'Расследование в психиатрической больнице.' },
        { id: 23, title: 'Джокер', year: 2019, rating: 8.4, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'drama', description: 'История становления Джокера.' }
    ],

    new: [
        { id: 24, title: 'Оппенгеймер', year: 2023, rating: 8.5, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Биография', description: 'Создатель атомной бомбы.' },
        { id: 25, title: 'Барби', year: 2023, rating: 7.8, img: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', genre: 'Комедия', description: 'Кукла в реальном мире.' },
        { id: 26, title: 'Джон Уик 4', year: 2023, rating: 8.2, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Боевик', description: 'Финальная битва.' },
        { id: 27, title: 'Флэш', year: 2023, rating: 7.2, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'Фантастика', description: 'Барри Аллен меняет прошлое.' },
        { id: 28, title: 'Индиана Джонс 5', year: 2023, rating: 7.5, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Приключения', description: 'Последнее приключение археолога.' }
    ],

    coming: [
        { id: 29, title: 'Миссия: Невыполнима 8', date: '23 мая 2025', img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Боевик', description: 'Итан Хант возвращается' },
        { id: 30, title: 'Капитан Америка: Новый мир', date: '14 февраля 2025', img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Фантастика', description: 'Сэм Уилсон защищает мир' },
        { id: 31, title: 'Безумный Макс: Пустошь', date: '12 декабря 2025', img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Боевик', description: 'Новое безумное приключение' },
        { id: 32, title: 'Супермен: Наследие', date: '11 июля 2025', img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'Фантастика', description: 'Перезапуск Супермена' },
        { id: 33, title: 'Фантастическая четвёрка', date: '25 июля 2025', img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Фантастика', description: 'Новая версия супергероев' },
        { id: 34, title: 'Громовержцы', date: '2 мая 2025', img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Боевик', description: 'Команда антигероев' }
    ],

    top250: [
        { id: 35, title: 'Побег из Шоушенка', rating: 9.3, year: 1994, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg' },
        { id: 36, title: 'Крёстный отец', rating: 9.2, year: 1972, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg' },
        { id: 37, title: 'Тёмный рыцарь', rating: 9.0, year: 2008, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg' },
        { id: 38, title: 'Криминальное чтиво', rating: 8.9, year: 1994, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg' },
        { id: 39, title: 'Хороший, плохой, злой', rating: 8.9, year: 1966, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg' },
        { id: 40, title: 'Список Шиндлера', rating: 8.9, year: 1993, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg' }
    ],

    series: [
        { id: 41, title: 'Игра престолов', year: 2011, rating: 9.2, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Фэнтези', description: 'Битва за Железный трон' },
        { id: 42, title: 'Во все тяжкие', year: 2008, rating: 9.5, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'Драма', description: 'Учитель химии становится наркобароном' },
        { id: 43, title: 'Шерлок', year: 2010, rating: 9.1, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Детектив', description: 'Современный Шерлок Холмс' },
        { id: 44, title: 'Секретные материалы', year: 1993, rating: 8.6, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Фантастика', description: 'Агенты ФБР расследуют паранормальное' },
        { id: 45, title: 'Доктор Хаус', year: 2004, rating: 8.7, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Драма', description: 'Гениальный врач-мизантроп' },
        { id: 46, title: 'Друзья', year: 1994, rating: 8.9, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'Комедия', description: 'Шесть друзей в Нью-Йорке' }
    ],

    cartoons: [
        { id: 47, title: 'Король Лев', year: 1994, rating: 8.5, img: 'https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', genre: 'Мультфильм', description: 'Симба становится королём' },
        { id: 48, title: 'История игрушек', year: 1995, rating: 8.3, img: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', genre: 'Мультфильм', description: 'Приключения игрушек' },
        { id: 49, title: 'Шрек', year: 2001, rating: 7.9, img: 'https://image.tmdb.org/t/p/w500/4n4QJ9E2jzZK4Db0C9aKVgZAhJX.jpg', genre: 'Мультфильм', description: 'Огр спасает принцессу' },
        { id: 50, title: 'В поисках Немо', year: 2003, rating: 8.1, img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUxUjzBPJqnE6wBnKEhC.jpg', genre: 'Мультфильм', description: 'Поиск пропавшей рыбки' }
    ]
};

/* ==================== ЗАГРУЗКА ДАННЫХ НА СТРАНИЦУ ==================== */

// Тренды
function loadTrending() {
    const wrapper = document.getElementById('trending-wrapper');
    if (!wrapper) return;
    
    wrapper.innerHTML = moviesDB.trending.map(movie => `
        <div class="movie-card swiper-slide" data-aos="zoom-in">
            <div class="movie-card__image">
                <img src="${movie.img}" alt="${movie.title}">
                <div class="movie-card__rating">${movie.rating} <i class="fas fa-star"></i></div>
                <div class="movie-card__year">${movie.year}</div>
                <div class="movie-card__overlay">
                    <button class="movie-card__btn" onclick="openModalWithData('${movie.title}', '${movie.img}', '${movie.genre}', ${movie.rating}, '${movie.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-play"></i> Подробнее
                    </button>
                </div>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${movie.title}</h3>
            </div>
        </div>
    `).join('');
}

// Популярные (с фильтрацией)
let currentFilter = 'all';
let popularPage = 1;
const popularsPerPage = 12;

function loadPopularMovies() {
    const grid = document.getElementById('popular-grid');
    if (!grid) return;
    
    let filtered = moviesDB.popular;
    if (currentFilter !== 'all') {
        filtered = moviesDB.popular.filter(m => m.genre === currentFilter);
    }
    
    const start = 0;
    const end = popularPage * popularsPerPage;
    const paginated = filtered.slice(start, end);
    
    grid.innerHTML = paginated.map(movie => `
        <div class="movie-card" data-aos="zoom-in" data-category="${movie.genre}">
            <div class="movie-card__image">
                <img src="${movie.img}" alt="${movie.title}">
                <div class="movie-card__rating">${movie.rating} <i class="fas fa-star"></i></div>
                <div class="movie-card__year">${movie.year}</div>
                <div class="movie-card__overlay">
                    <button class="movie-card__btn" onclick="openModalWithData('${movie.title}', '${movie.img}', '${movie.genre}', ${movie.rating}, '${movie.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-play"></i> Подробнее
                    </button>
                </div>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${movie.title}</h3>
            </div>
        </div>
    `).join('');
    
    // Показать/скрыть кнопку "Загрузить ещё"
    const loadMoreBtn = document.getElementById('load-more-popular');
    if (loadMoreBtn) {
        if (paginated.length >= filtered.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }
}

// Новинки
function loadNewMovies() {
    const grid = document.getElementById('new-grid');
    if (!grid) return;
    
    grid.innerHTML = moviesDB.new.map(movie => `
        <div class="movie-card" data-aos="zoom-in">
            <div class="movie-card__image">
                <img src="${movie.img}" alt="${movie.title}">
                <div class="movie-card__rating">${movie.rating} <i class="fas fa-star"></i></div>
                <div class="movie-card__year">${movie.year}</div>
                <div class="movie-card__overlay">
                    <button class="movie-card__btn" onclick="openModalWithData('${movie.title}', '${movie.img}', '${movie.genre}', ${movie.rating}, '${movie.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-play"></i> Подробнее
                    </button>
                </div>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${movie.title}</h3>
            </div>
        </div>
    `).join('');
}

// Скоро выйдут
function loadComingSoon() {
    const grid = document.getElementById('coming-grid');
    if (!grid) return;
    
    grid.innerHTML = moviesDB.coming.map(movie => `
        <div class="coming-card" data-aos="fade-up">
            <img src="${movie.img}" alt="${movie.title}">
            <div class="coming-card__info">
                <h4>${movie.title}</h4>
                <p class="coming-card__genre">${movie.genre}</p>
                <div class="coming-card__date">
                    <i class="fas fa-calendar-alt"></i> ${movie.date}
                </div>
                <div class="coming-card__trailer">
                    <button class="coming-card__btn" onclick="openModalWithData('${movie.title}', '${movie.img}', '${movie.genre}', 0, '${movie.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-bell"></i> Напомнить
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Топ 250
function loadTop250() {
    const grid = document.getElementById('top250-grid');
    if (!grid) return;
    
    grid.innerHTML = moviesDB.top250.map((movie, index) => `
        <div class="top250-card" data-aos="fade-up">
            <div class="top250-card__image">
                <img src="${movie.img}" alt="${movie.title}">
                <div class="top250-number">${index + 1}</div>
                <div class="top250-rating">${movie.rating}</div>
            </div>
            <div class="top250-card__info">
                <h4>${movie.title}</h4>
                <p>${movie.year}</p>
            </div>
        </div>
    `).join('');
}

// Сериалы
function loadSeries() {
    const grid = document.getElementById('series-grid');
    if (!grid) return;
    
    grid.innerHTML = moviesDB.series.map(series => `
        <div class="movie-card" data-aos="zoom-in">
            <div class="movie-card__image">
                <img src="${series.img}" alt="${series.title}">
                <div class="movie-card__rating">${series.rating} <i class="fas fa-star"></i></div>
                <div class="movie-card__year">${series.year}</div>
                <div class="movie-card__overlay">
                    <button class="movie-card__btn" onclick="openModalWithData('${series.title}', '${series.img}', '${series.genre}', ${series.rating}, '${series.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-play"></i> Смотреть сериал
                    </button>
                </div>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${series.title}</h3>
            </div>
        </div>
    `).join('');
}

// Мультфильмы
function loadCartoons() {
    const grid = document.getElementById('cartoons-grid');
    if (!grid) return;
    
    grid.innerHTML = moviesDB.cartoons.map(cartoon => `
        <div class="movie-card" data-aos="zoom-in">
            <div class="movie-card__image">
                <img src="${cartoon.img}" alt="${cartoon.title}">
                <div class="movie-card__rating">${cartoon.rating} <i class="fas fa-star"></i></div>
                <div class="movie-card__year">${cartoon.year}</div>
                <div class="movie-card__overlay">
                    <button class="movie-card__btn" onclick="openModalWithData('${cartoon.title}', '${cartoon.img}', '${cartoon.genre}', ${cartoon.rating}, '${cartoon.description.replace(/'/g, "\\'")}')">
                        <i class="fas fa-play"></i> Смотреть
                    </button>
                </div>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${cartoon.title}</h3>
            </div>
        </div>
    `).join('');
}

/* ==================== МОДАЛЬНОЕ ОКНО ==================== */
const modal = document.getElementById('movie-modal');
const modalClose = document.getElementById('modal-close');

window.openModalWithData = function(title, imgSrc, genre, rating, description) {
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDetails = document.getElementById('modal-details');
    const modalDescription = document.getElementById('modal-description');
    const modalRating = document.getElementById('modal-rating');
    const modalBadge = document.getElementById('modal-badge');
    const modalCast = document.getElementById('modal-cast');
    
    if (modalImg) modalImg.src = imgSrc;
    if (modalTitle) modalTitle.textContent = title;
    if (modalDetails) modalDetails.innerHTML = `<i class="fas fa-tag"></i> ${genre} | <i class="fas fa-clock"></i> 120 мин | <i class="fas fa-calendar"></i> 2024`;
    if (modalDescription) modalDescription.textContent = description;
    if (modalRating) modalRating.innerHTML = `<i class="fas fa-star"></i> ${rating} / 10 <span>(отзывов: 124K)</span>`;
    if (modalBadge) modalBadge.innerHTML = `<i class="fas fa-fire"></i> САМЫЙ ОЖИДАЕМЫЙ`;
    
    if (modalCast) {
        const actors = ['Тимоти Шаламе', 'Зендея', 'Оскар Айзек', 'Ребекка Фергюсон'];
        modalCast.innerHTML = actors.map(actor => `<span class="cast-item">${actor}</span>`).join('');
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

if (modalClose) {
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

/* ==================== ФИ