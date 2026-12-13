
FROM python:3.12-slim

WORKDIR /app

COPY store_management.py .

CMD ["python", "-u", "store_management.py"]
