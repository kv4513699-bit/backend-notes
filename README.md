# Backend Developer Notes - AI, OAuth 2.0, Saga, Docker

## 1. How AI Helps Backend Developer
- **API Development:** REST API, HTTP Methods (GET, POST, PUT, DELETE)
- **Authentication:** Login, JWT, Password Hashing
- **Business Logic:** Reusable Functions, Workflows
- **Error Handling:** Try-Except, 500 Error Debugging
- **API Documentation:** Request / Response Structure

## 2. OAuth 2.0
OAuth 2.0 = Password diye bina Token se access dena.
Example: LinkedIn login with Gmail.

**Roles:**
- Resource Owner = User
- Client App = LinkedIn / Udemy
- Resource Server = Gmail / Facebook
- Authorization Server = Token deta hai

**Flow:**
Client -> Login -> Authorization Code -> Code + Secret -> Access Token -> Data

**Grants:** Authorization Code, Implicit, Resource Owner Credential, Client Credentials, Refresh Token

> OAuth is NOT Authentication, it is Authorization Layer.

## 3. Saga Pattern
Example: Kerala Trip - Cab (Success) -> Flight (Success) -> Hotel (Fail) = Rollback All

**Types:**
- Orchestration: Ek Boss (Orchestrator) sabko control karta hai
- Choreography: Koi Boss nahi, sab Event sunte hain

## 4. Dockerization
```bash
docker build -t myapp .
docker login -u username
docker push myapp
docker pull myapp
docker run myapp


### 4. Ab OAuth Ka Code Banao - `oauth_example.py`

```bash
cat > oauth_example.py << 'EOF'
# OAuth 2.0 Simple Example - Authorization Code Grant Flow
# Example: Login with Gmail to access LinkedIn

users = {"parth": "12345"}
auth_codes = {}
access_tokens = {}

def login(username, password):
    if users.get(username) == password:
        code = "AUTH_CODE_123"
        auth_codes[code] = username
        print(f"Login Success! Auth Code: {code}")
        return code
    print("Login Failed")
    return None

def get_token(auth_code, client_secret):
    if auth_code in auth_codes and client_secret == "MY_SECRET":
        token = "ACCESS_TOKEN_XYZ"
        access_tokens[token] = auth_codes[auth_code]
        print(f"Access Token Generated: {token}")
        return token
    print("Invalid Code / Secret")
    return None

def get_user_data(token):
    if token in access_tokens:
        user = access_tokens[token]
        return {"name": user, "email": f"{user}@gmail.com", "photo": "profile.jpg"}
    return {"error": "Invalid Token"}

# Flow Run
code = login("parth", "12345")
token = get_token(code, "MY_SECRET")
print(get_user_data(token))
