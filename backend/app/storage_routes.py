
from uuid import uuid4
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException
from botocore.exceptions import ClientError, BotoCoreError

from app.storage import (
    upload_file,
    delete_file,
    generate_download_url,
    check_storage_connection,
)

router = APIRouter(
    prefix="/api/storage",
    tags=["Cloud Storage"],
)


@router.get("/health")
def storage_health():
    """Check Backblaze B2 connection."""
    if check_storage_connection():
        return {
            "status": "connected",
            "provider": "Backblaze B2",
        }

    raise HTTPException(
        status_code=503,
        detail="Backblaze storage connection failed",
    )


@router.post("/upload")
def upload_to_cloud(file: UploadFile = File(...)):
    """Upload a file to Backblaze B2."""
    object_name = f"{uuid4().hex}_{Path(file.filename or 'upload').name}"

    try:
        result = upload_file(
            file.file,
            object_name,
            file.content_type,
        )

        return {
            "message": "File uploaded successfully",
            **result,
        }

    except (ClientError, BotoCoreError) as error:
        raise HTTPException(
            status_code=500,
            detail="File upload failed",
        ) from error

    finally:
        file.file.close()


@router.get("/download/{filename}")
def download_from_cloud(filename: str):
    """Generate a temporary download URL."""
    try:
        url = generate_download_url(filename)

        return {
            "filename": filename,
            "download_url": url,
            "expires_in": 3600,
        }

    except (ClientError, BotoCoreError) as error:
        raise HTTPException(
            status_code=500,
            detail="Could not generate download link",
        ) from error


@router.delete("/delete/{filename}")
def delete_from_cloud(filename: str):
    """Delete a file from Backblaze B2."""
    try:
        result = delete_file(filename)

        return {
            "message": "File deleted successfully",
            **result,
        }

    except (ClientError, BotoCoreError) as error:
        raise HTTPException(
            status_code=500,
            detail="File deletion failed",
        ) from error
