class Approver:
    def take_decision(self, level):
        if level == "LOW":
            return "DEPLOYED AUTOMATICALLY"
        elif level == "MEDIUM":
            return "REQUIRES APPROVAL"
        return "DEPLOYMENT BLOCKED"
