# 🚀 BigQuery Release Notes Tracker & X Publisher

A modern web application built with **Python Flask** and vanilla HTML, CSS, and JavaScript that tracks official **Google Cloud BigQuery Release Notes** in real time and allows users to compose and share updates directly to **X (Twitter)**.

![BigQuery Release Notes Tracker](https://img.shields.io/badge/Google%20Cloud-BigQuery-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.1-000000?style=for-the-badge&logo=flask&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## ✨ Features

- 📡 **Live RSS Feed Ingestion**: Connects directly to Google Cloud's BigQuery RSS feed (`cloud.google.com/feeds/bigquery-release-notes.xml`).
- 🔄 **On-Demand Refresh & Spinner**: Interactive refresh button with an animated SVG spinner to fetch the latest updates at any time.
- 🏷️ **Smart Categorization**: Automatically categorizes release notes into **Feature**, **Changed**, **Fixed**, or **Deprecated** using intelligent keyword extraction.
- 🔎 **Real-Time Client Filtering**: Instant keyword search bar and tag filter pills without page reloads or additional server requests.
- 🐦 **X (Twitter) Tweet Composer**: Select any update to open a pre-filled Tweet modal complete with release title, formatted summary, relevant hashtags (`#BigQuery #GoogleCloud #DataEngineering`), a live 280-character counter gauge, and a direct button opening the X Web Intent.
- 🛡️ **Resilient Fallback Handling**: Seamlessly serves cached release notes if external network requests fail or time out, ensuring 100% uptime UX.
- 🎨 **Modern Dark Glassmorphic UI**: High-contrast, modern dark-mode aesthetic with custom CSS tokens, smooth hover transitions, and code snippet formatting.

---

## 🛠️ Tech Stack

- **Backend**: Python 3.12+, Flask 3.x, `feedparser`, `requests`, `urllib3`
- **Frontend**: HTML5, Vanilla CSS3 (Custom Design System with CSS variables), Vanilla JavaScript (ES6 Modules)
- **Deployment & Tooling**: Virtualenv, Git, GitHub

---

## 📁 Directory Structure

```text
cli-first/
├── app.py              # Flask server, RSS parsing, tag engine, & REST API
├── requirements.txt    # Python dependencies
├── .gitignore          # Git exclusion rules
├── templates/
│   └── index.html      # HTML dashboard layout & Tweet modal
└── static/
    ├── style.css       # Dark glassmorphic design system & UI components
    └── app.js          # Client-side state, live search, & modal logic
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- **Python 3.10+**
- **Git**

### Step-by-Step Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/pawelc/pawel-event-talks-app.git
   cd pawel-event-talks-app
   ```

2. **Create and Activate a Virtual Environment**
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **Linux / macOS**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Flask Development Server**
   ```bash
   python app.py
   ```

5. **Open in Browser**
   Navigate to **`http://127.0.0.1:5000`** in your browser.

---

## 🔌 API Reference

### `GET /api/release-notes`

Fetches and returns parsed release notes from the Google Cloud RSS feed.

#### Example Response:
```json
{
  "status": "success",
  "is_live": true,
  "feed": {
    "title": "BigQuery Release Notes",
    "updated": "2026-08-01 17:39:46",
    "count": 25
  },
  "entries": [
    {
      "id": "bq-2026-07-28-vector-search",
      "title": "BigQuery Vector Search now supports HNSW indexing in GA",
      "published": "July 28, 2026",
      "link": "https://cloud.google.com/bigquery/docs/release-notes#July_28_2026",
      "tags": ["Feature"],
      "content": "<p>BigQuery <strong>Vector Search</strong> now generally available...</p>",
      "plain_summary": "BigQuery Vector Search now supports HNSW indexing in GA..."
    }
  ]
}
```

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/pawelc/pawel-event-talks-app/issues).
