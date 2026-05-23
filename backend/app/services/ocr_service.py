import easyocr
import numpy as np
from PIL import Image


# Create the OCR reader once.
# This may take time when the backend first starts.
reader = easyocr.Reader(["en"])


def extract_text_from_image(image: Image.Image) -> str:
    """
    This function reads text from an image using EasyOCR.
    It returns the extracted text as one string.
    """

    # Convert image into NumPy array because EasyOCR needs this format
    image_array = np.array(image)

    # Read text from the image
    results = reader.readtext(image_array, detail=0)

    # Combine detected lines into one text block
    return "\n".join(results)