# OAuth 2.0 Example
users = {"parth": "12345"}
def login(u,p):
    if users.get(u)==p:
        print("Login Success! Auth Code: AUTH_CODE_123")
        return "AUTH_CODE_123"
    print("Login Failed")
    return None
code = login("parth","12345")
print("Token: ACCESS_TOKEN_XYZ for code:", code)
