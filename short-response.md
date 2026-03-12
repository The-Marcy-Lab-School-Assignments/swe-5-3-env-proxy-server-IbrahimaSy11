# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1:

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**Your answer here**:
It is unsafe to make requests to a third-party API directly from frontend JavaScript because the API key is exposed in the client-side code. Anyone can open the browser developer tools and see the API key inside the request. This creates a security risk because a malicious user can copy the API key and use it for their own requests. They could abuse the API, send many requests, or exceed the rate limit, which could cause the API key to be blocked or the account to be charged.

---

## Question 2: What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**Your answer here**:
The proxy server strategy means the frontend does not call the third-party API directly. Instead, the frontend sends a request to a backend server that acts as a proxy. The backend server stores the API key securely and makes the request to the API. Then the server sends the response back to the frontend. This helps avoid exposing API keys in client-side code because the key stays on the server and is never visible in the browser.

---

## Question 3:

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**Your answer here**:
An environment variable is a variable that stores sensitive information like API keys outside of the source code. We store API keys in a `.env` file so the keys stay private and are not visible in the code that gets shared. The `.gitignore` file is used to prevent the `.env` file from being committed to GitHub. If the `.env` file is accidentally pushed to GitHub, the API keys could be exposed publicly and anyone could use them or abuse the API.
