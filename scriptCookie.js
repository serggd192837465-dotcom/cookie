 // ===== Функции для cookie =====
    function setCookie(name, value, days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);

      document.cookie =
        name + "=" + encodeURIComponent(value) +
        "; expires=" + date.toUTCString() +
        "; path=/";
    }

    function getCookie(name) {
      const cookies = document.cookie.split("; ");

      for (let i = 0; i < cookies.length; i++) {
        if (cookies[i].startsWith(name + "=")) {
          return decodeURIComponent(cookies[i].substring(name.length + 1));
        }
      }

      return null;
    }

    function deleteCookie(name) {
      document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    }

    // ===== Элементы =====
    const cookiePopup = document.getElementById("cookiePopup");
    const closeCookieBtn = document.getElementById("closeCookieBtn");

    const visitsText = document.getElementById("visitsText");

    const nameForm = document.getElementById("nameForm");
    const nameInput = document.getElementById("nameInput");
    const helloBlock = document.getElementById("helloBlock");
    const helloText = document.getElementById("helloText");
    const logoutBtn = document.getElementById("logoutBtn");

    const adBanner = document.getElementById("adBanner");
    const closeAdBtn = document.getElementById("closeAdBtn");

    // ===== 1. Попап про куки =====
    if (getCookie("cookieAccepted") === "true") {
      cookiePopup.style.display = "none";
    }

    closeCookieBtn.addEventListener("click", function () {
      setCookie("cookieAccepted", "true", 365);
      cookiePopup.style.display = "none";
    });

    // ===== 2. Подсчёт посещений =====
    let visits = getCookie("visits");

    if (visits === null) {
      visits = 1;
    } else {
      visits = Number(visits) + 1;
    }

    setCookie("visits", visits, 365);
    visitsText.textContent = "Вы посетили эту страницу " + visits + " раз";

    // ===== 3. Имя пользователя =====
    function renderUser() {
      const username = getCookie("username");

      if (username) {
        nameForm.style.display = "none";
        helloBlock.style.display = "block";
        helloText.textContent = "Привет, " + username + "!";
      } else {
        nameForm.style.display = "block";
        helloBlock.style.display = "none";
      }
    }

    nameForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = nameInput.value.trim();

      if (name === "") {
        alert("Введите имя");
        return;
      }

      setCookie("username", name, 7);
      nameInput.value = "";
      renderUser();
    });

    logoutBtn.addEventListener("click", function () {
      deleteCookie("username");
      renderUser();
    });

    renderUser();

    // ===== 4. Рекламный баннер =====
    if (getCookie("adClosed") === "true") {
      adBanner.style.display = "none";
    }

    closeAdBtn.addEventListener("click", function () {
      setCookie("adClosed", "true", 7);
      adBanner.style.display = "none";
    });