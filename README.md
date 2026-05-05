# Full-Stack Quiz Application Setup

This repository contains the backend Express server required to upgrade your localStorage-based quiz application into a production-ready application powered by Neon PostgreSQL.

## Prerequisites
- Node.js installed

## 1. Local Setup
1. Open a terminal in this folder.
2. Ensure dependencies are installed by running:
   ```bash
   npm install
   ```
3. Run the backend server:
   ```bash
   node server.js
   ```
4. The server will run on `` and automatically connect to your Neon DB.

## 2. Database Initialization
You can execute the SQL query located in `init.sql` directly in the Neon Console's SQL Editor to set up your `results` table. 

## 3. Frontend Updates
Since the full HTML file was cut off, I couldn't provide the exact drop-in replacements within your HTML. Please check `frontend-replacements.js` for exactly how to transition away from `localStorage` using the native `fetch()` API for both saving and retrieving quiz results.

## 4. Deployment to Render/Railway
This codebase is ready to be deployed.
1. Push this folder to a GitHub repository.
2. Connect the repository to your Render or Railway account as a **Web Service**.
3. Set the Build Command: `npm install`
4. Set the Start Command: `node server.js`
5. Add an Environment Variable for your production database:
   - Key: `DATABASE_URL`
   - Value: `postgresql://neondb_owner:npg_ZWNPf8S3sUQu@ep-wispy-tree-amq1i06l-pooler.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`
   *(Render will provide its own PORT variable automatically).*

Once deployed, make sure to update the URLs in your frontend `fetch` calls from `` to your new production URL.
