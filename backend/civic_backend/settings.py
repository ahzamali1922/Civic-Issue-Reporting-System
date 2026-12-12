import json
import os
import dj_database_url
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def _environment_list(name, default):
    value = os.environ.get(name)
    if value is None or not value.strip():
        return default

    value = value.strip()
    if value.startswith("["):
        try:
            values = json.loads(value)
        except json.JSONDecodeError:
            values = value[1:-1].split(",")
    else:
        values = value.split(",")

    if isinstance(values, str):
        values = values.split(",")
    if not isinstance(values, list) or not all(
        isinstance(item, str) for item in values
    ):
        raise ValueError(
            f"{name} must be a comma-separated string or a list of strings"
        )

    return [
        item.strip().strip("\"'")
        for item in values
        if item.strip().strip("\"'")
    ]


# 1. Fixed SECRET_KEY lookup (env var name first, fallback second)
SECRET_KEY = os.environ.get(
    "SECRET_KEY",
    "django-insecure-uro6-$q_5#h4i^okj@&9n(k-h*5++g!633e8lw)w2b8zuuv%qm",
)

DEBUG = os.environ.get("DEBUG", "True") == "True"

ALLOWED_HOSTS = _environment_list(
    "ALLOWED_HOSTS",
    ["127.0.0.1", "localhost", "civic-issue-reporting-system-39d92.containers.snapdeploy.app"],
)

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'issues',
    'rest_framework',
    'corsheaders',
]

# 2. Added WhiteNoiseMiddleware right after SecurityMiddleware
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'civic_backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'civic_backend.wsgi.application'

DATABASES = {
    "default": dj_database_url.config(
        default=f"sqlite:///{os.path.join(BASE_DIR, 'db.sqlite3')}",
        conn_max_age=600,
    )
}

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# Static & Media files
STATIC_URL = "/static/"
STATIC_ROOT = os.path.join(BASE_DIR, "staticfiles")
STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

LOGIN_URL = '/login/'
LOGIN_REDIRECT_URL = '/my-issues/'
LOGOUT_REDIRECT_URL = '/login/'

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}

# 3. Dynamic CORS & CSRF origins via environment variables
CORS_ALLOWED_ORIGINS = [
    origin.rstrip("/")
    for origin in _environment_list(
        "CORS_ALLOWED_ORIGINS",
        [
            "http://localhost:3000",
            "http://127.0.0.1:3000",
            "https://civic-issue-reporting-system-kappa.vercel.app",
            "https://civora.dev",
            "https://www.civora.dev",
        ],
    )
]

CSRF_TRUSTED_ORIGINS = [
    origin.rstrip("/")
    for origin in _environment_list(
        "CSRF_TRUSTED_ORIGINS",
        [
            "http://localhost:3000",
            "http://127.0.0.1:3000",
            "http://127.0.0.1:8000",
            "https://civic-issue-reporting-system-kappa.vercel.app",
            "https://civora.dev",
            "https://www.civora.dev",
        ],
    )
]

CORS_ALLOW_CREDENTIALS = True

# 4. Automatic cross-domain HTTPS cookie settings when DEBUG=False
if not DEBUG:
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_SAMESITE = 'None'
    CSRF_COOKIE_SECURE = True
    CSRF_COOKIE_SAMESITE = 'None'
else:
    SESSION_COOKIE_SECURE = False
    SESSION_COOKIE_SAMESITE = 'Lax'
    CSRF_COOKIE_SECURE = False
    CSRF_COOKIE_SAMESITE = 'Lax'