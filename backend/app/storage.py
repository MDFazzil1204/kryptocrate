
import os
from pathlib import Path

import boto3
from dotenv import load_dotenv
from botocore.config import Config
from botocore.exceptions import ClientError

# Load .env from the backend root directory
ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(ENV_PATH, override=True)

# Backblaze configuration
B2_KEY_ID = os.getenv("B2_KEY_ID")
B2_APPLICATION_KEY = os.getenv("B2_APPLICATION_KEY")
B2_BUCKET_NAME = os.getenv("B2_BUCKET_NAME")
B2_ENDPOINT_URL = os.getenv("B2_ENDPOINT_URL")
B2_REGION = os.getenv("B2_REGION")

# Validate configuration
required_settings = {
    "B2_KEY_ID": B2_KEY_ID,
    "B2_APPLICATION_KEY": B2_APPLICATION_KEY,
    "B2_BUCKET_NAME": B2_BUCKET_NAME,
    "B2_ENDPOINT_URL": B2_ENDPOINT_URL,
    "B2_REGION": B2_REGION,
}

missing = [name for name, value in required_settings.items() if not value]

if missing:
    raise RuntimeError(
        f"Missing Backblaze configuration: {', '.join(missing)}"
    )

# Create the Backblaze S3 client
s3_client = boto3.client(
    "s3",
    endpoint_url=B2_ENDPOINT_URL,
    aws_access_key_id=B2_KEY_ID,
    aws_secret_access_key=B2_APPLICATION_KEY,
    region_name=B2_REGION,
    config=Config(
        signature_version="s3v4",
        s3={"addressing_style": "path"},
    ),
)


def check_storage_connection():
    try:
        s3_client.head_bucket(Bucket=B2_BUCKET_NAME)
        print("Backblaze connection successful!")
        return True

    except Exception as error:
        print("Backblaze connection error:", repr(error))
        return False

def upload_file(file_obj, object_name, content_type):
    """Upload a file to Backblaze B2."""
    s3_client.upload_fileobj(
        file_obj,
        B2_BUCKET_NAME,
        object_name,
        ExtraArgs={
            "ContentType": content_type or "application/octet-stream"
        },
    )

    return {
        "filename": object_name,
        "status": "uploaded",
    }


def generate_download_url(object_name, expires_in=3600):
    """Generate a temporary download link."""
    return s3_client.generate_presigned_url(
        "get_object",
        Params={
            "Bucket": B2_BUCKET_NAME,
            "Key": object_name,
        },
        ExpiresIn=expires_in,
    )


def delete_file(object_name):
    """Delete a file from Backblaze B2."""
    s3_client.delete_object(
        Bucket=B2_BUCKET_NAME,
        Key=object_name,
    )

    return {
        "filename": object_name,
        "status": "deleted",
    }
