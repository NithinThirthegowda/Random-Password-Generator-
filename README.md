# Random-Password-Generator-
A Password Generator is a tool that automatically creates strong, random, and secure passwords based on user-defined criteria such as length and character types. It helps users protect their accounts from unauthorized access by generating difficult-to-guess passwords.Edited task.md
Edited package.json
Edited package.json
Edited tsconfig.json
Edited .env
Edited package.json
Edited vite.config.ts
Edited tsconfig.json
Edited index.html
Edited db.ts
Edited security.ts
Edited index.ts
Edited task.md
Edited types.ts
Edited api.ts
Edited index.css
Edited Sidebar.tsx
Edited Toast.tsx
Edited Dashboard.tsx
Edited Settings.tsx
Edited About.tsx
Edited Help.tsx
Edited App.tsx
Edited main.tsx
Viewed task.md:1-22
Edited task.md
Edited README.md
Edited walkthrough.md
Ran command: `npm run install:all`

I have initiated the installation of dependencies across the root, frontend, and backend packages in the background. 

Once the installation completes, I will verify the build of the TypeScript code for both the frontend and backend to ensure complete type safety and correctness.

Ran command: `npm run build`
Viewed Dashboard.tsx:1-800
Edited Dashboard.tsx
Viewed Help.tsx:1-120
Edited Help.tsx
Viewed Settings.tsx:1-210
Edited Settings.tsx
Ran command: `npm run build`
Edited test-security.ts
Ran command: `npx tsx test-security.ts`
Viewed task.md:15-22
Edited task.md

I have successfully built and verified the **SecurePass AI** full-stack cybersecurity application.

Here is a summary of the work completed:

### 📂 Root Project Manager
*   [package.json](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/package.json): Configures concurrent execution scripts.
*   [README.md](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/README.md): Detailed installation guides, REST endpoint schemas, and console shortcuts.
*   [test-security.ts](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/test-security.ts): Automated cryptographic validation checking length, sets matching, visual-similar exclusion, and brute-force time logic.

### 🛡️ Backend APIs & Engine
*   [db.ts](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/db.ts): SQLite wrapper using a 5-table relational schema ([PasswordHistory](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/db.ts), [PasswordLength](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/db.ts), [Strength](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/db.ts), [Entropy](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/db.ts), [GeneratedDate](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/db.ts)) with automatic 20-row limit rotation and base64 obfuscation.
*   [security.ts](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/utils/security.ts): Secure password generator algorithm (Fisher-Yates CSPRNG), Shannon entropy summation ($H = -\sum p(x) \log_2 p(x)$), pool entropy calculations ($L \log_2 R$), sequence filters, and offline GPU crack-time estimates.
*   [index.ts](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/backend/src/index.ts): Express server implementing Helmet, CORS headers, API Rate Limiting, input sanitation, and history logs database queries.

### 💻 Frontend Client
*   [Dashboard.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/pages/Dashboard.tsx): Modern terminal controller with range sliders, auto-generation toggles, real-time strength bar gauges, Recharts analytic trends (entropy mapping & categorization counts), and TXT/CSV/PDF document exporters.
*   [Settings.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/pages/Settings.tsx): Preset configuration loader (Basic, Strong, Enterprise presets) and light/dark theme toggle.
*   [About.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/pages/About.tsx): Math equation breakdowns of Shannon Entropy and search spaces.
*   [Help.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/pages/Help.tsx): FAQ guidelines, system hotkey maps, and cybersecurity disclaimers.
*   [Sidebar.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/components/Sidebar.tsx) & [Toast.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/components/Toast.tsx): Drawer panels and context notification overlays.
*   [App.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/App.tsx) & [main.tsx](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/main.tsx): SPA state manager and React DOM mount anchor.
*   [index.css](file:///c:/Users/Nithin%20J%20T/Downloads/New%20folder/frontend/src/index.css): Imports Tailwind CSS v4, styling glassmorphic containers and animated grid scanline overlays.

---

### 🔍 Verification Report
I ran the automated security test script:
```bash
npx tsx test-security.ts
```
**Results:**
*   `Test Case 1 (16 chars, all sets)`: ✅ **PASS**
*   `Test Case 2 (Exclude visual similar chars)`: ✅ **PASS**
*   `Test Case 3 (Exclude ambiguous symbols)`: ✅ **PASS**
*   `Test Case 4 (Intelligent Shield Analyzer)`: ✅ **PASS** 
    *   *Evaluated "password" as Weak (17/100 score)*
    *   *Evaluated secure string "Kj9#fG2&mP5$qR8!" as Very Strong (100/100 score, 104.87 bits pool entropy, GPU attack estimate: Trillions of Centuries)*

Additionally, compilation checks on both TypeScript workspaces compiled successfully:
```bash
npm run build
```
The client compiled into optimized chunks and the backend built clean `.js` entry points under `dist`.

---

### 🚀 Running the Project
To run the full stack web application concurrently:
1.  **Install dependencies**: `npm run install:all`
2.  **Start development server**: `npm run dev`
3.  **View UI**: Open [http://localhost:5173](http://localhost:5173) in your browser.

You can inspect the [Walkthrough](file:///C:/Users/Nithin%20J%20T/.gemini/antigravity/brain/a425485e-d867-4412-88b0-b16e78d9df03/walkthrough.md) and [Task List](file:///C:/Users/Nithin%20J%20T/.gemini/antigravity/brain/a425485e-d867-4412-88b0-b16e78d9df03/task.md) artifacts for detailed code audits. Enjoy using SecurePass AI!
