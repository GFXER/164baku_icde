# 164baku ICDE - Intelligent Commerce & Design Ecosystem

Welcome to the complete, thesis-grade **Decision Support System (DSS)**. This repository contains the fully architected 5-layer microservice environment designed to solve real-time predictive and operational challenges in scarcity-driven micro-commerce.

---

## 🚀 How to Run the Full Application

The ecosystem is composed of several decoupled services. To launch the full ICDE on your machine, open your terminal and run the following commands in separate windows:

### 1. Start the Data Layer (PostgreSQL & Redis)
Ensure Docker is running on your machine. This spins up the immutable EventLog and Pub/Sub broker.
```bash
docker-compose up -d
```

### 2. Start the Operation Layer (Node.js Backend)
This starts the Commerce, Logistics, and Production APIs, and connects Prisma to the database.
```bash
cd backend-core
npm install
npx prisma db push
npm run dev
```

### 3. Start the Intelligence & Decision Layer (Python AI Service)
This spins up the Random Forest Predictor, SHAP Explainer, Monte Carlo Digital Twin, and the Decision Orchestrator.
```bash
cd ai-service
pip install fastapi uvicorn pandas scikit-learn shap redis numpy
python main.py
```

### 4. Start the Visualization Layer (Next.js Frontend)
This launches the human-in-the-loop dashboard, integrating React, TailwindCSS, Recharts, and Three.js.
```bash
cd frontend
npm install
npm run dev
```

---

## 📊 Access the Market Intelligence Terminal

Once the servers are spinning, open your web browser and navigate to:
👉 **[http://localhost:3000/admin/terminal](http://localhost:3000/admin/terminal)**

You will see the live UI rendering the predictive hype cycles, regional demand heatmaps, and the SHAP Explainable AI panel.

## 📚 Academic Documentation
If you are preparing for your thesis defense, navigate to the `docs/academic/` folder. It contains the complete theoretical framework, architectural mapping, and your final defense presentation script.
