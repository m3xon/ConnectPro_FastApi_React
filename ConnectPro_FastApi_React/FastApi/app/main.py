from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import users

app = FastAPI()

app.include_router(users.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],  # allows OPTIONS, POST, GET, etc.
    allow_headers=["*"],
)

app.include_router(users.router, prefix="/users", tags=["Users"])
