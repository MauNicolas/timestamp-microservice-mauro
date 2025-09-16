\# ⏰ Timestamp Microservice API - MAURO



\## 🚀 freeCodeCamp Back End Development and APIs Project



A microservice API that converts dates to Unix timestamps and UTC strings, built with Node.js and Express.



---



\## 📡 API Documentation



\### Base URL

\- \*\*Local\*\*: `http://localhost:3000`

\- \*\*Live\*\*: `https://your-app-name.render.com` (replace with your deployment URL)



\### Endpoints



\#### `GET /api/:date?`

Convert dates to Unix timestamps and UTC strings.



\*\*Parameters:\*\*

\- `date` (optional): Date string, Unix timestamp, or empty for current time



\*\*Examples:\*\*

```bash

\# Current timestamp

GET /api/



\# Unix timestamp (milliseconds)

GET /api/1451001600000



\# Date string

GET /api/2015-12-25



\# Natural language

GET /api/December 25, 2015

