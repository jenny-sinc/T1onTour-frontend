# 🌍 T1 on Tour: Global T1D Resource Map

[![License: AGPL v3](https://shields.io)](https://gnu.org)

Insulin Finder is a community-driven, open-source web application designed to help travellers with Type 1 Diabetes locate hospitals, clinics, and pharmacies stocking insulin in unfamiliar countries. 

Navigating foreign healthcare systems while managing insulin supplies can be stressful and dangerous. This platform crowdsources medical locations globally, allowing travellers to find the resources they need quickly and safely. The web app is completely free, does not require premium sign-up fees, and is built for the global T1D community.

🔗 **Live Web Application:** [TBC](TBC) 
TBC...
--- 

## 🛠️ Tech Stack

- **Frontend:** React (Create React App) & TypeScript
- **Styling:** Bootstrap & Bootswatch (Brite theme)
- **Backend & Database:** Supabase 

---

## 🚀 Local Development Setup

To run this application locally on your machine for development or testing, follow these steps.

### Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org) 
- [npm](https://npmjs.com) 
- [Git](https://git-scm.com)

### Step 1: Clone the Repository
```bash
git clone https://github.com/jenny-sinc/t1ot-frontend.git
cd t1ot-frontend
```

### Step 2: Install Dependencies
Install the required packages using npm:
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy the example environment configuration file to create your local variables:
```bash
cp .env.example .env
```
Open the newly created `.env` file and populate it with your local development keys or your assigned sandbox credentials.

### Step 4: Run the Application
Start the local webpack development server:
```bash
npm start
```
Your browser should automatically open to [http://localhost:3000](http://localhost:3000).

---

## 🛡️ License & Medical Disclaimer

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0-or-later)**. See the `LICENSE` file for details.

### ⚠️ Important Medical Disclaimer
*T1 on Tour is a crowdsourced location directory tool. The information provided on this platform is for general informational purposes only. It does not constitute medical advice. Users must independently verify that facilities are open and have appropriate insulin types available before traveling in an emergency.*
