StoreFlow 🛒
معرفی پروژه

StoreFlow یک پلتفرم سازمانی مدیریت فروشگاه است که با هدف مدیریت متمرکز محصولات، موجودی و اطلاعات عملیاتی طراحی شده است.

این پروژه با استفاده از FastAPI و PostgreSQL توسعه داده شده و دارای داشبورد مدیریتی تحت وب و REST API است.

StoreFlow علاوه بر توسعه نرم‌افزار، بستری برای پیاده‌سازی مفاهیم عملی DevOps مانند کانتینرسازی، مدیریت سرویس‌ها، ذخیره‌سازی پایدار اطلاعات، Reverse Proxy، HTTPS و خودکارسازی فرایند CI است.

قابلیت‌های اصلی

قابلیت‌های نرم‌افزاری

داشبورد مدیریتی تحت وب

مدیریت محصولات (CRUD)

جستجوی محصولات

مدیریت اطلاعات موجودی

اعتبارسنجی اطلاعات ورودی

جلوگیری از ثبت محصولات تکراری

REST API

مستندات تعاملی Swagger

Health Check

قابلیت‌های DevOps

کانتینرسازی با Docker

مدیریت سرویس‌ها با Docker Compose

استفاده از PostgreSQL 16

ذخیره‌سازی پایدار اطلاعات با Docker Volume

راه‌اندازی Nginx به‌عنوان Reverse Proxy

انتقال خودکار HTTP به HTTPS

پیکربندی SSL/TLS محلی

اجرای برنامه با کاربر غیر Root

خودکارسازی Build و Validation با GitHub Actions

معماری پروژه

مرورگر کاربر از طریق Nginx به برنامه FastAPI متصل می‌شود. برنامه نیز برای ذخیره و بازیابی اطلاعات با PostgreSQL ارتباط برقرار می‌کند.

GitHub Actions وظیفه خودکارسازی فرایند Build و اعتبارسنجی را بر عهده دارد.

تکنولوژی‌ها

بخش

تکنولوژی

زبان برنامه‌نویسی

Python 3.12

بک‌اند

FastAPI

دیتابیس

PostgreSQL 16

ORM

SQLAlchemy

وب‌سرور

Uvicorn

Reverse Proxy

Nginx

کانتینرسازی

Docker

مدیریت سرویس‌ها

Docker Compose

CI

GitHub Actions

فرانت‌اند

HTML، CSS، JavaScript، Bootstrap

اجرای پروژه

git clone https://github.com/nimarasouli18-rs/storeflow-devops-project.git

cd storeflow-devops-project

فایل .env را مطابق راهنمای بخش انگلیسی ایجاد کنید.

سپس:

docker compose up --build -d

بررسی وضعیت سرویس‌ها:

docker compose ps

آدرس‌های دسترسی:

داشبورد: https://localhost

مستندات API: https://localhost/docs

سلامت سرویس: https://localhost/health

توجه: گواهی فعلی HTTPS خودامضا (Self-Signed) است و برای محیط Production باید با گواهی معتبر جایگزین شود.

وضعیت توسعه

پروژه به‌صورت مرحله‌ای در حال توسعه است. زیرساخت Docker، PostgreSQL، Nginx و CI پیاده‌سازی شده‌اند و مراحل بعدی شامل Ansible، Kubernetes، مانیتورینگ و استقرار خودکار هستند.

Developed by Nima Rasouli
