FROM python:3.12-slim

WORKDIR /app

# Install system dependencies required by psycopg2 and Pillow/OpenCV
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy and install Python dependencies from backend/
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend application code
COPY backend/ .

# Collect static files for WhiteNoise
RUN python manage.py collectstatic --noinput

# Run migrations and start Gunicorn on SnapDeploy's assigned PORT
CMD sh -c "python manage.py migrate && gunicorn civic_backend.wsgi:application --bind 0.0.0.0:${PORT:-8000} --timeout 120 --workers 1"