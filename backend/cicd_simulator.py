from pipeline import Pipeline
from risk_engine import calculate_risk
from approver import Approver

class CICDSimulator:
    def __init__(self):
        self.last_result = None  # store last cycle

    def run_full_cycle(self):
        if self.last_result:  # return previous result if exists
            return self.last_result

        pipeline = Pipeline()
        pipeline_data = pipeline.run()

        risk, level = calculate_risk(
            pipeline_data["fail_rate"],
            pipeline_data["change_size"],
            pipeline_data["incidents"],
            pipeline_data["vulnerabilities"],
            pipeline_data["complexity"],
        )

        approver = Approver()
        decision = approver.take_decision(level)

        self.last_result = {
            "pipeline": pipeline_data,
            "risk_score": risk,
            "risk_level": level,
            "decision": decision,
        }

        return self.last_result

    # Optional: reset for a new simulation
    def reset_cycle(self):
        self.last_result = None
