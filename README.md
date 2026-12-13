StoreFlow 🛒

English | فارسی

English

StoreFlow is a small store management app built with FastAPI, SQLAlchemy and SQLite, with a web dashboard and a REST API. It is also my hands-on DevOps practice project: it started as a Python CLI script and is being turned step by step into a containerized, automated, deployable service.

Features
Web dashboard served at /
REST API to create, list, search, update and delete products
Input validation (name 1–100 chars, price > 0, stock ≥ 0)
Duplicate product names are rejected (409 Conflict)
Case-insensitive partial-match search
Health check endpoint at /health
Interactive API docs (Swagger UI) at /docs
Runs in Docker as a non-root user, with persistent data in a named volume
Tech Stack
Layer	Technology
Backend	Python 3.12, FastAPI, Uvicorn
Database	SQLite via SQLAlchemy
Frontend	Jinja2 template, vanilla JS, CSS
Containers	Docker, Docker Compose
Quick Start (Docker)
bash
git clone https://github.com/nimarasouli18-rs/storeflow-devops-project.git
cd storeflow-devops-project
docker compose up --build -d

Then open:

Dashboard: http://localhost:8000
API docs: http://localhost:8000/docs
Health: http://localhost:8000/health

Stop the app (data is kept in the store-data volume):

bash
docker compose down

To also delete the data: docker compose down -v

Run Locally (without Docker)
bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdir -p data          # SQLite needs this folder to exist
uvicorn app.main:app --reload
API Endpoints
Method	Endpoint	Description
GET	/	Web dashboard
GET	/health	Health check
GET	/api/products	List all products
POST	/api/products	Create a product
GET	/api/products/search?name=...	Search products by name
PUT	/api/products/{id}	Update a product
DELETE	/api/products/{id}	Delete a product

Example:

bash
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Keyboard", "price": 29.99, "stock": 10, "category": "Accessories"}'
Project Structure
text
.
├── app/
│   ├── main.py          # FastAPI app and routes
│   ├── models.py        # SQLAlchemy models
│   ├── database.py      # DB engine and session
│   ├── templates/       # HTML (Jinja2)
│   └── static/          # CSS and JS
├── data/                # SQLite database (not committed)
├── Dockerfile
├── compose.yml
├── requirements.txt
└── store_management.py  # Original CLI version (v2.0), kept for history
Data Persistence

The SQLite file lives in /app/data inside the container, backed by the store-data named volume. Data survives docker compose down and container restarts.

Roadmap
[x] Containerize with Docker and Compose
[ ] Pin dependency versions
[ ] Add automated tests
[ ] CI pipeline with GitHub Actions (build + health check)
[ ] Push image to a container registry
[ ] Provision and deploy with Ansible
[ ] Deploy on Kubernetes
[ ] Monitoring and observability
History

Version 1–2 was a command-line script (store_management.py) for registering and searching products in memory. The project has since been rewritten as a web service.

فارسی

StoreFlow یک اپلیکیشن ساده‌ی مدیریت فروشگاه است که با FastAPI، SQLAlchemy و SQLite ساخته شده و هم داشبورد وب دارد و هم REST API. این پروژه تمرین عملی DevOps من هم هست: از یک اسکریپت ساده‌ی خط فرمان شروع شد و قدم‌به‌قدم به یک سرویس کانتینری، خودکار و قابل استقرار تبدیل می‌شود.

امکانات
داشبورد وب روی مسیر /
‏REST API برای ساخت، لیست، جستجو، ویرایش و حذف محصول
اعتبارسنجی ورودی (نام ۱ تا ۱۰۰ کاراکتر، قیمت بزرگ‌تر از صفر، موجودی صفر یا بیشتر)
جلوگیری از ثبت نام تکراری (خطای 409 Conflict)
جستجوی بدون حساسیت به حروف بزرگ/کوچک و بر اساس بخشی از نام
مسیر بررسی سلامت سرویس در /health
مستندات تعاملی API (Swagger UI) در /docs
اجرا در Docker با کاربر غیر root و ذخیره‌ی داده‌ها در volume
تکنولوژی‌ها
لایه	تکنولوژی
بک‌اند	‏Python 3.12، ‏FastAPI، ‏Uvicorn
دیتابیس	‏SQLite از طریق SQLAlchemy
فرانت‌اند	قالب Jinja2، جاوااسکریپت ساده، ‏CSS
کانتینر	‏Docker، ‏Docker Compose
شروع سریع (با Docker)
bash
git clone https://github.com/nimarasouli18-rs/storeflow-devops-project.git
cd storeflow-devops-project
docker compose up --build -d

بعد از اجرا، این آدرس‌ها را باز کنید:

داشبورد: http://localhost:8000
مستندات API: http://localhost:8000/docs
سلامت سرویس: http://localhost:8000/health

توقف برنامه (داده‌ها در volume با نام store-data می‌مانند):

bash
docker compose down

برای پاک کردن داده‌ها هم: docker compose down -v

اجرای محلی (بدون Docker)
bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdir -p data          # SQLite به وجود این پوشه نیاز دارد
uvicorn app.main:app --reload
مسیرهای API
متد	مسیر	توضیح
GET	/	داشبورد وب
GET	/health	بررسی سلامت
GET	/api/products	لیست همه‌ی محصولات
POST	/api/products	ساخت محصول
GET	/api/products/search?name=...	جستجو بر اساس نام
PUT	/api/products/{id}	ویرایش محصول
DELETE	/api/products/{id}	حذف محصول

نمونه:

bash
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Keyboard", "price": 29.99, "stock": 10, "category": "Accessories"}'
ساختار پروژه
text
.
├── app/
│   ├── main.py          # اپ FastAPI و مسیرها
│   ├── models.py        # مدل‌های SQLAlchemy
│   ├── database.py      # اتصال و session دیتابیس
│   ├── templates/       # قالب HTML
│   └── static/          # CSS و JS
├── data/                # دیتابیس SQLite (commit نمی‌شود)
├── Dockerfile
├── compose.yml
├── requirements.txt
└── store_management.py  # نسخه‌ی اولیه‌ی CLI (v2.0) برای ثبت تاریخچه
ماندگاری داده

فایل SQLite داخل کانتینر در مسیر /app/data قرار دارد و روی volume با نام store-data ذخیره می‌شود. با docker compose down یا ری‌استارت کانتینر، داده‌ها پاک نمی‌شوند.

نقشه‌ی راه
[x] کانتینری کردن با Docker و Compose
[ ] ثابت کردن نسخه‌ی وابستگی‌ها
[ ] نوشتن تست خودکار
[ ] پایپ‌لاین CI با GitHub Actions (build و health check)
[ ] ارسال image به یک container registry
[ ] آماده‌سازی و استقرار با Ansible
[ ] استقرار روی Kubernetes
[ ] مانیتورینگ و observability
تاریخچه

نسخه‌های ۱ و ۲ یک اسکریپت خط فرمان (store_management.py) برای ثبت و جستجوی محصول در حافظه بودند. بعداً پروژه به‌صورت یک سرویس وب بازنویسی شد.
