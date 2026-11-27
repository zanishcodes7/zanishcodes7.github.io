# Zanish Rohail — Data & Pipeline Engineer

I build practical data ingestion, redaction, validation, star-schema modeling, and backend workflows using Python, SQL, PostgreSQL, Docker, and local AWS emulation. Most of my work focuses on taking raw inputs—PDFs, flat files, API responses, or ERP tables—and turning them into clean, verifiable outputs with clear audit trails.

**Live Portfolio:** https://zanishcodes7.github.io  
**GitHub:** https://github.com/zanishcodes7  
**LinkedIn:** https://www.linkedin.com/in/zanish-rohail  
**Location:** Rawalpindi / Islamabad, Pakistan

---

## Featured Projects

### 1. DocvaultAI — Local Document PII Redaction Pipeline
A local document redaction and review workflow designed so sensitive files can be processed without shipping raw PII out to third-party services.
* **What it does:** Ingests PDFs, applies redaction rules for sensitive fields and custom terms, renders side-by-side original vs. redacted views, and records pipeline runs in an audit log.
* **How it's built:** Python, Docker, PyMuPDF, and Floci (local S3 and SQS emulation) for local event/queue flow.

### 2. Medallion Lakehouse ETL Pipeline & Monitoring Dashboard
A three-layer ETL pipeline structured around data quality gates rather than blind ingestion.
* **What it does:** Pulls raw CSV, Excel, and JSON records into a Bronze layer, validates and standardizes data into Silver Parquet files, isolates bad rows into quarantine instead of silently dropping or corrupting them, and exposes Gold star-schema fact and dimension views alongside JSON run logs in Flask.
* **How it's built:** Python, pandas, PyArrow, and Flask.

### 3. NASA Asteroid Hazard Statistical Analysis
An end-to-end API ingestion and hypothesis-testing dashboard built around near-Earth object records.
* **What it does:** Fetches near-Earth object data from NASA REST APIs, flattens nested JSON payloads into tabular records, runs Welch's t-test in SciPy to compare size distributions, and visualizes results in a Flask web view.
* **How it's built:** Python, pandas, SciPy, Flask, and Chart.js.

### 4. 3-Tier Hybrid Text Classification Engine
A cascading text classification pipeline that balances speed, learned patterns, and fallback coverage.
* **What it does:** Routes incoming feedback across deterministic Regex rules first, a trained TF-IDF + Logistic Regression model second, and an LLM fallback tier when needed, while tracking category counts and live telemetry in Flask.
* **How it's built:** Python, Flask, Scikit-Learn, and Regex.

---

## Experience

### Odoo & Python Developer — IT Legends (Jan 2025 – Jan 2026)
* Built automated QWeb/PDF reporting modules backed by Odoo and PostgreSQL across sales, project operations, and financial workflows.
* Wrote SQL joins, aggregations, and computed ORM fields to reconcile operational and financial records across relational models.
* Created data-conversion wizards with schema validation rules to import and standardize operational data with stakeholders.

---

## Education & Core Stack

* **Education:** BS Data Science at National University of Modern Languages (NUML), expected 2029; FSc & Matric at Army Public School (2021–2025).
* **Data & Pipelines:** ETL pipelines, medallion architecture, data validation & quarantine, Parquet & PyArrow, star schema modeling, Docker & Floci (S3/SQS).
* **Programming, Backend & ML:** Python, SQL & PostgreSQL, pandas, NumPy, PyMuPDF, Flask & REST APIs, Scikit-Learn, SciPy, Odoo ORM & QWeb, Git & GitHub.

---

## Contact

* **Email:** zanish.rohail11@gmail.com
* **Phone:** 0303-5533977
