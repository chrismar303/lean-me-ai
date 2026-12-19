from fastapi import FastAPI

app = FastAPI(title="LeanMe AI")


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}