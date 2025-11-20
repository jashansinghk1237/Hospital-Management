import os

# Define the folder structure
base_path = "D:\BEAST PROJECT\Hospital-Management"

folder_structure = [
    "backend/controllers",
    "backend/models",
    "backend/routes",
    "backend/services",
    "backend/middlewares",
    "backend/utils",
    "backend/config",
    
    "frontend/public",
    "frontend/src/assets",
    "frontend/src/components",
    "frontend/src/pages",
    "frontend/src/services",
    "frontend/src/hooks",

    "mobile-app/lib",
    "mobile-app/android",
    "mobile-app/ios",

    "ai-services/symptom-predictor",
    "ai-services/scheduler-optimizer",
    "ai-services/triage-classifier",

    "database/seed-data",

    "docker"
]

# Create folders
for folder in folder_structure:
    os.makedirs(os.path.join(base_path, folder), exist_ok=True)

# Create placeholder files
files_to_create = [
    "backend/app.js",
    "frontend/src/App.jsx",
    "frontend/tailwind.config.js",
    "mobile-app/pubspec.yaml",
    "docker/Dockerfile",
    "docker/docker-compose.yml",
    ".env",
    "README.md",
    "package.json"
]

for file in files_to_create:
    with open(os.path.join(base_path, file), 'w') as f:
        f.write("")

base_path  # return path so user can download
