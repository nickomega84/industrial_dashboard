# 🏭 Industrial Core API (Node.js & Express)

A containerized RESTful API designed to simulate the backend monitoring system for an Industry 4.0 manufacturing plant. 

This MVP provides real-time telemetry data (status, temperature, processed parts) from industrial machinery, built with scalability and cross-environment parity in mind.

## 🚀 Tech Stack

* **Runtime:** Node.js (v20)
* **Framework:** Express.js
* **Security:** CORS (Cross-Origin Resource Sharing) configured for decoupled client consumption.
* **Infrastructure:** Fully containerized via Docker & Docker Compose.

## ⚡ Architecture Highlights

* **Scalability:** The application is Dockerized, allowing it to be easily deployed and scaled as a microservice in Cloud environments (AWS, Azure) depending on factory load.
* **Environment Parity:** The `Dockerfile` handles all dependency installations implicitly, ensuring any developer can run the exact same environment without local `node_modules` conflicts.
* **Stateless MVP:** Currently utilizes a static JSON mock for machinery telemetry, primed to be swapped for a relational database connection (e.g., PostgreSQL) in the next iteration.

## 🛠️ Local Setup

Running the API requires only **Docker** installed on your machine. No local Node.js installation is needed.

### 1. Start the Container
Clone the repository and spin up the environment:

```bash
git clone [https://github.com/nickomega84/industrial_dashboard.git](https://github.com/nickomega84/industrial_dashboard.git)
cd industrial_dashboard
docker compose up --build
```

### 2. Verify the API
Once the container is running, the API will be listening on port 4000. Open your browser or use Postman to hit the main endpoint:

`http://localhost:4000/api/machines`