import random

class Pipeline:
    def run(self):
        passed = random.randint(60, 120)
        failed = random.randint(0, 20)
        total = passed + failed

        return {
            "passed": passed,
            "failed": failed,
            "fail_rate": round(failed / total, 2) if total else 0,
            "change_size": random.randint(1, 20),
            "incidents": random.randint(0, 4),
            "vulnerabilities": random.randint(0, 10),
            "complexity": round(random.uniform(1.0, 10.0), 2),
        }
