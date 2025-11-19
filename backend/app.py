from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from cicd_simulator import CICDSimulator

app = FastAPI()
simulator = CICDSimulator()  # single instance

# Allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get current or last simulation
@app.get("/run-cycle")
def run_cycle():
    return simulator.run_full_cycle()

# Optional: reset for new simulation
@app.get("/reset-cycle")
def reset_cycle():
    simulator.reset_cycle()
    return {"message": "Cycle reset"}
