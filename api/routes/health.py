from fastapi import APIRouter

router = APIRouter()


@router.get("/health", tags=["health"])
def healthcheck():
    return {"status": "ok"}
