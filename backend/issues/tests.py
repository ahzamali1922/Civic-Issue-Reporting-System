from django.test import TestCase
from ml import predict


class ImageModelLoadingTests(TestCase):
    def test_saved_image_model_loads(self):
        self.assertIsNotNone(predict.image_model)
