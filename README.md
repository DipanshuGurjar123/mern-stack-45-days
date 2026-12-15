# mern-stack-45-days

// Backend readme

1. what is Node.js?

Answer - Node.js is a javaScript run time environment, executes javaScript code outside a browser, especially on the server side.

2. Is Node.js a programming language?

Answer - No, javascript is not a programming language it is a run time environment.

3. Why do we use Node.js?

Answer - 
- To create backend servers.
- To build REST APIs.
- To connect applications with databases like MongoDB.
- To handle user authentication.
- To manage files and folders.
- To handle multiple requests efficiently.


4. How does Node.js work?

Answer - Node.js mainly uses:
- V8 Engine: Executes JavaScript code.
- Event Loop: Helps handle asynchronous operations.
- Libuv: Handles asynchronous I/O and provides the event loop and thread pool.

5. What is the difference between JavaScript and Node.js?

Answer - JavaScript      	        Node.js
    Programming language	   Runtime environment
    Runs in browsers	       Runs outside browsers
    Handles frontend logic	   Commonly used for backend
    Browser APIs available	   File system and server APIs available

6. Why do we use Node.js?

Answer - 
Node.js is used for backend development because it allows developers to execute JavaScript outside the browser. It provides an event-driven, non-blocking I/O architecture, which makes it efficient for handling multiple concurrent requests. It is commonly used for building REST APIs, web servers and real-time applications.

- Backend Development: To write server-side code using JavaScript.
- API Development: To create REST APIs that connect frontend and backend.
- Database Connectivity: To connect applications with databases like MongoDB.
- Asynchronous Operations: To handle multiple requests efficiently without blocking the main execution flow.
- File Handling: To read, write and manage files.
- Real-time Applications: To build chat applications, live notifications and messaging systems using Socket.IO.


Day 02 - Backend

1. What is Modules?
Answer - Modules in Node.js are reusable blocks of code that help us organize our application into separate files.

Instead of writing all code in one file, we divide it into multiple files (modules) and use them wherever required.

2. Why do we use modules?
Answer -
- Code Reusability: We can use the same code in multiple files.
- Code Organization: Keeps code clean and organized.
- Maintainability: Makes debugging and updating easier.
- Separation of Concerns: Different files handle different tasks.


3. Types of Modules in Node.js
There are mainly three types:

- Built-in Modules -

These modules are already provided by Node.js.

- Local Modules -

Modules that we create ourselves in our project.


4. What is require()?
Answer - 
require() is a built-in function in Node.js used to import modules using the CommonJS module system. It allows us to access functions, objects and variables exported from other modules, making code reusable and organized.

5. Why do we use require()?
- To import built-in modules.
- To import our own local modules.
- To import third-party packages.
- To reuse code from different files.