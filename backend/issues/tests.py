from unittest.mock import patch

from django.test import TestCase
from civic_backend.settings import _environment_list
from ml import predict


class EnvironmentListParsingTests(TestCase):
    def test_parses_bracketed_deployment_values(self):
        with patch.dict(
            "os.environ",
            {"CORS_ALLOWED_ORIGINS": "[https://example.com, https://www.example.com]"},
        ):
            self.assertEqual(
                _environment_list("CORS_ALLOWED_ORIGINS", []),
                ["https://example.com", "https://www.example.com"],
            )

    def test_parses_json_array_values(self):
        with patch.dict(
            "os.environ",
            {"CORS_ALLOWED_ORIGINS": '["https://example.com"]'},
        ):
            self.assertEqual(
                _environment_list("CORS_ALLOWED_ORIGINS", []),
                ["https://example.com"],
            )


class ImageModelLoadingTests(TestCase):
    def test_saved_image_model_loads(self):
        self.assertIsNotNone(predict.image_model)
