from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import main_router

app = FastAPI()

app.include_router(main_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],  # allows OPTIONS, POST, GET, etc.
    allow_headers=["*"],
)

