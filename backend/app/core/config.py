import os
from dotenv import load_dotenv


# Load values from the .env file
load_dotenv()


class Settings:
    """
    This class stores project settings from the .env file.
    """

    openai_api_key: str = os.getenv("OPENAI_API_KEY", "")
    openai_model: str = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")
    frontend_url: str = os.getenv("FRONTEND_URL", "http://localhost:5173")


# Create one settings object that other files can import
settings = Settings()