# CRUD Project

A simple app for adding, viewing, editing, and deleting users by name and email. Built with Node.js, Express, and SQLite.

## Requirements

Node.js 22.13 or newer, with npm installed.

## How to run

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open http://localhost:3000 in your browser.

Enter a name and email, then click **Add** to add a user to the list. Use **Edit** or **Delete** to manage existing users.

User data is saved locally in `users.db`, which is created automatically when the server starts.

To stop the server, press **Ctrl+C** in the terminal.
