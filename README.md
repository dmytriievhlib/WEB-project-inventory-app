# WEB-project Inventory Admin Panel (Lab 7)

## Опис

Адміністративна панель для управління інвентарем складу.
Дозволяє виконувати повний CRUD (створення, перегляд, редагування, видалення) через API.

---

## Функціонал

* Перегляд списку інвентарю (таблиця)
* Додавання нового інвентарю
* Редагування існуючих записів
* Видалення з підтвердженням (Confirm Modal)
* Перегляд деталей інвентарю
* Завантаження та оновлення фото

---

## API

* `GET /inventory` — список
* `GET /inventory/:id` — деталі
* `POST /register` — створення (multipart/form-data)
* `PUT /inventory/:id` — оновлення даних
* `PUT /inventory/:id/photo` — оновлення фото
* `DELETE /inventory/:id` — видалення

---

## Технології

* React (Vite)
* Axios
* JavaScript (ES6+)
* CSS
* REST API
* FormData (для файлів)

---

## Структура проєкту

```
server/
├── node_modules/
├── uploads
├── index.js
├── package-lock.json
└── package.json
src/
├── components/
│   ├── inventory/
│   │   ├── InventoryTable.jsx
│   │   ├── InventoryForm.jsx
│   │   ├── InventoryDetails.jsx
│   │   └── ConfirmModal.jsx
├── pages/
│   ├── AdminInventory.jsx
│   ├── AdminInventoryCreate.jsx
│   ├── AdminInventoryEdit.jsx
│   └── AdminInventoryDetails.jsx
├── services/
│   └── inventoryApi.js
├── App.jsx
└── main.jsx
```

---

## Запуск
###Server
```bash
 cd inventory-app/server
 npm install
 node index.js
```
###Client
```bash
cd inventory-app
npm install
npm run dev
```

---

## Особливості
* Використано **Axios** для роботи з API
* Реалізовано **CRUD операції**
* Завантаження фото через **multipart/form-data**
* Обробка станів:
  * loading
  * error
  * empty

---

## Покращення
* Авторизація адміністратора
* Пагінація
* Пошук і фільтрація
* Drag & Drop для фото

---

## Автор
**Студент факультету електроніки та інформаційних технологій, 2026 рік Дмитрієв Гліб, група ФеІ-26**
