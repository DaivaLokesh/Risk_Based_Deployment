def calculate_risk(fail_rate, change_size, incidents, vulnerabilities, complexity):

    weights = {
        "test": 0.30,
        "change": 0.20,
        "incident": 0.20,
        "security": 0.15,
        "complexity": 0.15
    }

    test_score = fail_rate
    change_score = min(change_size / 20, 1)
    incident_score = min(incidents / 5, 1)
    security_score = min(vulnerabilities / 10, 1)
    complexity_score = min(complexity / 10, 1)

    risk = (
        weights["test"] * test_score +
        weights["change"] * change_score +
        weights["incident"] * incident_score +
        weights["security"] * security_score +
        weights["complexity"] * complexity_score
    )

    level = "LOW" if risk < 0.3 else "MEDIUM" if risk < 0.6 else "HIGH"

    return round(risk, 2), level
