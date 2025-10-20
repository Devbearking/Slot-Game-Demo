# 🎰 Slot Machine Game

A simple slot machine prototype built with **Pixi.js**, **GSAP**, and **Express.js** — featuring backend-driven spins, dynamic reels, and win calculation.

---

## 🚀 Features

* 🎨 Front-end built with **Vite**, **Pixi.js**, and **GSAP**
* 🧠 Backend using **Express.js**
* 🔁 Real-time spin results fetched from the API
* 💰 Win calculation logic (2 or 3 matching symbols)
* 🔧 Configurable reels and paytable system

---

## ⚙️ Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

Server runs at: `http://localhost:3000`

### Frontend

```bash
cd Assigment-Game
npm install
npm run dev
```

Frontend runs at: `http://localhost:8080`

---

## 🧮 Win Rules

| Symbol | 2 in a row | 3 in a row |
| :----- | :--------- | :--------- |
| sym01  | $1         | $2         |
| sym02  | $1         | $2         |
| sym03  | $1         | $2         |
| sym04  | $2         | $4         |
| sym05  | $2         | $4         |
| sym06  | $2         | $4         |

---

## 🧠 Notes

* The front-end fetches spin results from `/api/spin`
* Reels and paytable are configured in `backend/src/config/config.js`
* The front-end reel visuals are dynamically aligned to backend results

---

## 🪙 Future Improvements

* Add balance tracking and auto-deduct spin cost
* Include animations for win lines
* Add sound effects and UI polish

---

**Author:** Deyvid Razsukanov
