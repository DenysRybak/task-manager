const API_URL = "http://127.0.0.1:8000";

// Отримання API-ключа
let API_KEY = sessionStorage.getItem("api_key");

if (!API_KEY) {
    API_KEY = prompt("Введіть API-ключ:");

    if (API_KEY) {
        sessionStorage.setItem("api_key", API_KEY);
    }
}

// Спільна функція для API-запитів
async function apiFetch(url, options = {}) {
    const headers = {
        ...(options.headers || {}),
        "X-API-Key": API_KEY
    };

    const response = await fetch(url, {
        ...options,
        headers
    });

    if (response.status === 401) {
        sessionStorage.removeItem("api_key");
        alert("Неправильний API-ключ! Оновіть сторінку та введіть правильний.");
    }

    return response;
}

// Завантаження завдань та категорій
document.addEventListener("DOMContentLoaded", () => {
    addCategorySelector();
    loadTasks();
    loadCategories();
});

// Створення поля вибору категорії
function addCategorySelector() {
    const textarea = document.getElementById("taskDescription");

    const select = document.createElement("select");
    select.id = "taskCategory";

    select.innerHTML = '<option value="">Без категорії</option>';

    textarea.insertAdjacentElement("afterend", select);
}

// Завантаження завдань
async function loadTasks() {
    try {
        const response = await apiFetch(`${API_URL}/tasks/`);

        if (!response.ok) {
            throw new Error("Не вдалося завантажити завдання");
        }

        const tasks = await response.json();

        const list = document.getElementById("tasksList");
        list.innerHTML = "";

        tasks.forEach(task => {
            const item = document.createElement("div");
            item.className = "task-item";

            const title = document.createElement("h3");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "Без опису";

            const status = document.createElement("p");
            status.textContent = task.completed
                ? "Статус: Виконано"
                : "Статус: Не виконано";

            const completeButton = document.createElement("button");
            completeButton.className = "complete-btn";
            completeButton.textContent = task.completed
                ? "Повернути"
                : "Виконати";

            completeButton.onclick = () => toggleTask(task);

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Видалити";

            deleteButton.onclick = () => deleteTask(task.id);

            item.append(
                title,
                description,
                status,
                completeButton,
                deleteButton
            );

            list.appendChild(item);
        });

    } catch (error) {
        console.error("Помилка завантаження завдань:", error);
    }
}

// Створення завдання
async function createTask() {
    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const categoryId = document.getElementById("taskCategory").value;

    if (!title) {
        alert("Введіть назву завдання!");
        return;
    }

    try {
        const response = await apiFetch(`${API_URL}/tasks/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                description: description || null,
                category_id: categoryId ? Number(categoryId) : null
            })
        });

        if (!response.ok) {
            throw new Error("Не вдалося створити завдання");
        }

        document.getElementById("taskTitle").value = "";
        document.getElementById("taskDescription").value = "";

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Зміна статусу завдання
async function toggleTask(task) {
    try {
        const response = await apiFetch(`${API_URL}/tasks/${task.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        });

        if (!response.ok) {
            throw new Error("Не вдалося оновити завдання");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Видалення завдання
async function deleteTask(id) {
    if (!confirm("Видалити це завдання?")) return;

    try {
        const response = await apiFetch(`${API_URL}/tasks/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Не вдалося видалити завдання");
        }

        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Завантаження категорій
async function loadCategories() {
    try {
        const response = await apiFetch(`${API_URL}/categories/`);

        if (!response.ok) {
            throw new Error("Не вдалося завантажити категорії");
        }

        const categories = await response.json();

        const list = document.getElementById("categoriesList");
        const select = document.getElementById("taskCategory");

        list.innerHTML = "";
        select.innerHTML = '<option value="">Без категорії</option>';

        categories.forEach(category => {
            const item = document.createElement("span");
            item.className = "category-item";
            item.textContent = category.name;

            list.appendChild(item);

            const option = document.createElement("option");
            option.value = category.id;
            option.textContent = category.name;

            select.appendChild(option);
        });

    } catch (error) {
        console.error("Помилка завантаження категорій:", error);
    }
}

// Створення категорії
async function createCategory() {
    const name = document.getElementById("categoryName").value.trim();

    if (!name) {
        alert("Введіть назву категорії!");
        return;
    }

    try {
        const response = await apiFetch(`${API_URL}/categories/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name
            })
        });

        if (!response.ok) {
            throw new Error("Не вдалося створити категорію");
        }

        document.getElementById("categoryName").value = "";

        loadCategories();

    } catch (error) {
        alert(error.message);
    }
}