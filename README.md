# vox_backend

This is the backend for the **Vox** project built using **Node.js** and **Express.js**.

## 📂 Project Structure

```
vox_backend/
├── node_modules/
├── src/
│   ├── config/
│   ├── controller/
│   ├── helpers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── index.js
├── .env
├── .env.dist
├── .gitIgnore
├── package.json
├── package-lock.json
└── README.md
├── vercel.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB (or PostgreSQL as per your database)
- Git

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/muhammad-hamza-liaqat/vox_backend.git
cd vox_backend
npm install
```

### Configuration

Create a `.env` file in the root directory with the necessary environment variables. or copy the env names from `.env.dist` for the reference and add your values Example:

```
PORT=8000
DB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/dbname
JWT_SECRET=your_jwt_secret
```

### Running the Server

```bash
npm run dev
```

Server will start on: [http://localhost:8000](http://localhost:8000)

## 🧪 Scripts

| Script        | Description                               |
| ------------- | ----------------------------------------- |
| `npm start`   | Start production server                   |
| `npm run dev` | Start server with nodemon for development |

## 📫 API Endpoints

The base URL for all endpoints is `/api`.

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| POST   | `api/auth/login`  | Login user        |
| POST   | `api/auth/signup` | Register new user |

## Features

- RESTful API using Express
- MongoDB integration with Mongoose
- User authentication (JWT + OTP)
- Password reset with email
- Modular route and controller structure
- google gemini/generative-ai integration
- gist integration
- error handling server never crushes

## Contributors

* [محمد حمزہ لیاقت](https://github.com/muhammad-hamza-liaqat) — Lead Developer & Maintainer

## License

This project is licensed under the [MIT License](LICENSE).
