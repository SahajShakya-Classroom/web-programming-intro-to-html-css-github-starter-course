from fastapi import FastAPI
from database import engine, Base
from routers import auth, todos

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Todo API - Lab 6")

app.include_router(auth.router)
app.include_router(todos.router)


@app.get("/")
def root():
    return {"message": "Todo API is running"}
