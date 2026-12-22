FROM python:3.11-slim
WORKDIR /app
COPY . /app
CMD ["python", "oauth_example.py"]
