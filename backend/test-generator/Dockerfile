FROM python:3.9-slim

WORKDIR /app

# torch can be large, so we might want to be careful in real prod, 
# for now standard install is fine for demo
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001"]
