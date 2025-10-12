Twynk
A full‑stack social media application inspired by Twitter. Built with Angular 19, NestJS, MongoDB, and TailwindCSS, Twynk enables users to connect, share, and engage in real‑time with a clean and modern UI.

✨ Features
- 🔐 Authentication – Register & Login with JWT
- 📝 Posts – Create posts with text and media uploads
- ❤️ Likes – Like posts with instant UI updates
- 💬 Replies – Reply to posts with threaded conversations
- 🔔 Notifications – Real‑time notifications for likes & replies
- 👤 Profile – User profile page with avatar upload & bio
- 📄 Post Detail – Dedicated page for each post with replies
- 🔎 User Pages – View other users’ profiles and posts
- 📱 Responsive UI – TailwindCSS powered, mobile‑friendly design

🛠 Tech Stack
Frontend
- Angular 19
- TailwindCSS
Backend
- NestJS
- MongoDB + Mongoose
- Socket.io (real‑time notifications)
Deployment
- Frontend: Vercel / Netlify
- Backend: Render / Railway / Heroku

🚀 Screenshots


⚡ Setup Instructions
Backend (NestJS)
cd backend
npm install
npm run start:dev


Frontend (Angular)
cd frontend
npm install
ng serve


App will be available at:
👉 Frontend: http://localhost:4200
👉 Backend API: http://localhost:3000

🧪 Testing
# Backend unit tests
npm run test

# E2E tests
npm run test:e2e



📦 Deployment
- Frontend can be deployed on Vercel/Netlify
- Backend can be deployed on Render/Heroku/Railway
- MongoDB Atlas for cloud database

📚 Learnings
While building Twynk, I worked on:
- Full‑stack integration (Angular ↔ NestJS ↔ MongoDB)
- Real‑time communication with Socket.io
- File uploads & avatar fallback handling
- Notification system design (unread/read, auto‑marking)
- Responsive UI with TailwindCSS

👨‍💻 Author
- Vivek Sahu
- 🔗 LinkedIn
- 🔗 GitHub

📜 License
This project is licensed under the MIT License.
