# SecurePass AI – Advanced Password Generator & Cyber Dashboard

SecurePass AI is an advanced, production-ready full-stack cybersecurity application designed to generate cryptographically secure passwords, perform information-theoretic complexity analysis, estimate multi-tier brute-force decryption windows, and manage secure session histories. 

This project demonstrates robust secure coding practices (OWASP compliance) and acts as an excellent portfolio item or final-year B.E./B.Tech Cyber Security project.

---

## 🚀 Key Features

*   **Cryptographically Secure Generator**: Utilizes Node's CSPRNG (`crypto.randomBytes`) combined with a secure Fisher-Yates shuffle to generate cryptographically random keys.
*   **Intelligent Shield Analyzer**:
    *   **Shannon Entropy**: Calculates real-time information density in bits using $H = -\sum p(x) \log_2 p(x)$.
    *   **Search Space Pool Entropy**: Calculates bits of theoretical entropy $E = L \log_2(R)$.
    *   **Pattern & Dictionary Scanning**: Evaluates sequential letters (`abc`), keyboard sweeps (`qwerty`), numeric rows (`123`), repeating keys (`aaa`), and dictionary matches.
*   **Relational SQLite DB History**: Stores the last 20 generated ciphers using a highly normalized, 5-table schema design. Passwords are base64-encrypted prior to database entry.
*   **Security Dashboard Analytics**: Visualizes historical entropy logs and password strength distributions using interactive line/pie charts (Recharts).
*   **Multi-Format Exporters**: One-click client-side report generator for **TXT**, **CSV**, and formatted **PDF Reports**.
*   **System Presets**: Preconfigured security policies (Basic, Strong, Enterprise) compliant with NIST recommendations.
*   **Premium Cybersecurity Theme**: High-fidelity dark glassmorphic design featuring neon green/blue animations, responsive sidebars, keyboard hotkeys, and dynamic toasts.

---

## 📂 Project Structure

```text
SecurePass AI/
├── backend/
│   ├── src/
│   │   ├── db.ts               # SQLite tables & query handlers
│   │   ├── index.ts            # REST API endpoints & Express setup
│   │   └── utils/
│   │       └── security.ts     # Generation, entropy, & crack time math
│   ├── tsconfig.json           # Backend compiler options
│   ├── package.json            # Express, Helmet, Rate Limit dependencies
│   └── .env                    # PORT & database path variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.tsx     # Drawer menu & system health
│   │   │   └── Toast.tsx       # Alert portal context & hooks
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx   # Sliders, metrics, graphs, history table
│   │   │   ├── Settings.tsx    # Preset policy buttons & themes
│   │   │   ├── About.tsx       # Shannon entropy & cracking mathematical proof
│   │   │   └── Help.tsx        # FAQ, command reference, & support
│   │   ├── services/
│   │   │   └── api.ts          # Native fetch client for endpoints
│   │   ├── types.ts            # Type structures
│   │   ├── App.tsx             # Coordinator & routing logic
│   │   ├── main.tsx            # React DOM mounting
│   │   └── index.css           # Tailwind v4 directives & glass effects
│   ├── package.json            # Recharts, Lucide, Tailwind v4
│   ├── index.html              # Core HTML structure & Google Fonts
│   └── vite.config.ts          # Vite configuration
├── package.json                # Root coordinator (concurrently)
└── README.md                   # Installation & usage documentation
```

---

## 🛠️ Installation & Setup

Ensure you have **Node.js (v18+)** installed.

### 1. Clone & Install Dependencies
Run the installation command from the **root** folder. This helper script installs the required dependencies for both the frontend and backend in one run:

```bash
npm run install:all
```

Alternatively, you can install them manually inside their folders:
```bash
# Backend setup
cd backend && npm install

# Frontend setup
cd ../frontend && npm install
```

### 2. Start Development Environment
Run the dev script from the **root** folder. This starts both the backend API and frontend Vite server concurrently:

```bash
npm run dev
```

*   **Frontend Client**: [http://localhost:5173](http://localhost:5173)
*   **Backend REST API**: [http://localhost:5000/api](http://localhost:5000/api)

---

## 🔒 Security Architectures (OWASP Compliance)

1.  **Strict Input Validation**: Endpoint parameters (`length`, options) are sanitized and validated. Out-of-bounds configurations (lengths outside 4–128) are blocked.
2.  **Helmet Protection**: Integrates Helmet middleware to secure HTTP headers, block clickjacking, disable MIME sniffing, and enforce Content Security Policies.
3.  **CORS Filters**: Configured to restrict REST API access exclusively to the verified local frontend origin (`http://localhost:5173`).
4.  **API Rate Limiting**: Standard API window limits (150 requests / 15 mins) protect endpoints against brute force attempts and DDoS traffic.
5.  **CSPRNG Obscurity**: Uses a secure hardware-source random generator. In-memory values are base64 obfuscated when written into SQLite files.

---

## 📊 REST API Endpoints

### 1. Generate Secure Password
*   **Route**: `POST /api/generate`
*   **Headers**: `Content-Type: application/json`
*   **Request Body**:
    ```json
    {
      "length": 16,
      "includeUppercase": true,
      "includeLowercase": true,
      "includeNumbers": true,
      "includeSpecial": true,
      "excludeSimilar": false,
      "excludeAmbiguous": false
    }
    ```
*   **Response**: Returns the generated password string and full strength analysis payload (entropy, metrics, crack times, recommendations).

### 2. Analyze Custom Password
*   **Route**: `POST /api/analyze`
*   **Request Body**:
    ```json
    {
      "password": "UserCustomPassword123!"
    }
    ```
*   **Response**: Analysis payload.

### 3. Database History Log Enquiries
*   `GET /api/history` - Returns the last 20 log records from the database.
*   `POST /api/history` - Adds a password record to the history database.
*   `DELETE /api/history/:id` - Deletes a specific history record.
*   `DELETE /api/history` - Truncates the history logs.

---

## ⌨️ Console Shortcuts
*   `Alt + G`: Auto-generate new password in the output terminal.
*   `Alt + C`: Copy the active generated password to clipboard.
