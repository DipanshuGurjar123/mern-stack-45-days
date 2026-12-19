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


// Day-3 //

1. What is the fs module?

Answer- The fs module stands for File System. It is a built-in module in Node.js that allows us to work with files and directories on our computer.

The fs module allows Node.js to interact with the file system, such as reading, writing, updating, and deleting files.

Using the fs module, we can perform different file operations, such as:
- Creating files.
- Reading files.
- Writing data into files.
- Updating existing files.
- Deleting files.
- Creating and deleting directories.
We don't need to install the fs module separately because it comes built-in with Node.js.


2. How do you import the fs module?
Answer - const fs = require("fs");

3. Is fs a built-in module?
Answer - Yes, fs is a built-in Node.js module, so we don't need to install it using npm.

4. What are the two commonly used ways to work with fs?
Answer - 
- fs – Callback-based and synchronous methods.
- fs/promises – Promise-based methods that work with async/await.


5. Difference between readFile() and readFileSync()?
Answer -
Both readFile() and readFileSync() are methods of the Node.js fs module used to read data from files.

The main difference is that readFile() is asynchronous, whereas readFileSync() is synchronous.
   1. readFile():
   - It reads a file asynchronously.
   - It does not block the execution of other code while reading the file.
   - It uses a callback function to handle the result.
   2. readFileSync():
   - It reads a file synchronously.
   - It blocks further code execution until the file is completely read.
   - It returns the file content directly.


6. Can we use async/await with file operations?
Answer- Yes, We can use the fs/promises module.

    <!-- const fs = require("fs/promises");

    async function readData() {
    const data = await fs.readFile("test.txt", "utf-8");
    console.log(data);
    }

    readData(); -->



7. Differnce between writeFile() and appendFile()? 
Answer- Both writeFile() and appendFile() are methods of the Node.js fs module used to write data into files.

The main difference is that writeFile() overwrites the existing file content, whereas appendFile() adds new data at the end of the existing file without removing the previous content.

   1. writeFile():
   - It writes data into a file.
   - If the file already contains data, it replaces the existing content.
   - If the file does not exist, it creates a new file.
   2. appendFile():
   - It adds new data at the end of an existing file.
   - It does not remove the previous content.
   - If the file does not exist, it creates a new file.



8. What is asynchronous programming?
Answer- Asynchronous programming is a way of writing code where a program does not have to wait for one task to finish before executing the next task.

Asynchronous programming allows us to execute multiple operations efficiently without waiting for each task to complete.

It allows Node.js to perform time-consuming operations like reading files, database operations, and API calls without blocking other code.

This makes applications faster and more efficient.

9. Why do we use asynchronous programming?
Answer- To perform time-consuming tasks without blocking the execution of other code.

10. How can we handle asynchronous operations in JavaScript?
Answer- 
Using:
- Callbacks
- Promises
- Async/Await


// Day-4 //

1. What is the Path module?
Answer- The path module is a built-in module in Node.js that is used to work with file and directory paths.

It provides different methods to create, join, resolve, and extract information from file paths.

It also helps us handle file paths correctly on different operating systems like Windows, Linux, and macOS.

We don't need to install it separately because it comes built-in with Node.js.


2. Why do we use the path module?
Answer- Yes, it is a built-in module, so we don't need to install it separately.


3. Difference between path.join() and path.resolve()?
Answer- Both path.join() and path.resolve() are methods of the Node.js path module used to work with file paths.

The main difference is that path.join() joins multiple path segments into a single normalized path, whereas path.resolve() creates an absolute path.

  1. path.join()
- Joins multiple path segments.
- Removes unnecessary . and .. segments.
- Does not necessarily return an absolute path.

  2. path.resolve()
- Converts a sequence of path segments into an absolute path.
- Resolves relative paths from the current working directory.
- Processes paths from right to left until it finds an absolute path.


4. What is the OS module?
Answer- The os module stands for Operating System. It is a built-in module in Node.js that allows us to get information about the computer's operating system and hardware.

Using the os module, we can get information like operating system name, CPU details, total memory, free memory, hostname, and system uptime.

We don't need to install it separately because it comes built-in with Node.js.


5. Why do we use the OS module?
Answer- We use it to get system information and understand the environment in which our Node.js application is running.



// Day-5-HTTP //

1. What is the HTTP module in Node.js?
Answer- The HTTP module is a built-in module in Node.js that allows us to create HTTP servers and handle HTTP requests and responses.

Using this module, we can create a server, receive requests from clients (like browsers), and send responses back to them.

It supports methods like GET, POST, PUT, and DELETE.


2. What is the difference between HTTP and HTTPS?
Answer- HTTP stands for HyperText Transfer Protocol, while HTTPS stands for HyperText Transfer Protocol Secure.

Both are used for communication between a client and a server, but HTTPS provides an additional layer of security using SSL/TLS encryption.

HTTP	                                        HTTPS
Not encrypted    	                       Encrypted using TLS
Less secure	                                 More secure
Usually uses port 80	                  Usually uses port 443
Data can be intercepted more easily     Protects data during transmission


3. What is the difference between req and res?
Answer- In Node.js, req and res are objects used to handle HTTP communication.
- req stands for Request. It contains information sent by the client to the server.
- res stands for Response. It is used by the server to send data back to the client.


4. What are HTTP methods?
Answer- HTTP methods define what action a client wants to perform on a server or a resource.

The most commonly used HTTP methods are:
Method	Purpose :-
GET 	-  To retrieve data
POST	-  To create new data
PUT	  -  To replace existing data
PATCH	-  To partially update data
DELETE - To delete data


5. What does server.listen() do?
Answer- server.listen() is a method in Node.js used to start an HTTP server and make it listen for incoming client requests on a specific port.

It takes a port number as an argument. We can also provide a callback function that executes when the server starts successfully.


6. What is a port?
Answer- A port is a communication endpoint that helps the operating system direct network traffic to the correct application.