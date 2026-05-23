from io import BytesIO
from PIL import Image


async def read_upload_image(file) -> Image.Image:
    """
    This function receives an uploaded image file from FastAPI,
    reads its bytes, and converts it into a PIL image.
    """

    # Read the uploaded file as bytes
    image_bytes = await file.read()

    # Convert bytes into an image
    image = Image.open(BytesIO(image_bytes))

    # Convert image to RGB for consistency
    return image.convert("RGB")