# Shelf Awareness: Learning to be Shelf Aware.

## Overview

Shelf Awareness is designed around a simple idea: users should be able to see what food they already have and use that information to make better recipe decisions.

A user can manage pantry items, browse available recipes, save recipes, and determine whether they have enough ingredients to make a recipe. The project combines a modern web frontend with a PostgreSQL database, Prisma ORM, and authentication through NextAuth.

This project was originally built as a group software engineering project and is now being continued as a personal summer development project. The goal of this fork is to improve the codebase, polish the user experience, add more complete features, and prepare the project for portfolio use.

## Use Cases 

Current and planned use cases include:
- Users can create and manage a personal pantry inventory.
- Users can browse recipes and compare recipe ingredients against their pantry items.
- Users can save recipes they want to revisit later.
- Users can identify which recipe ingredients they already have and which ones they still need.
- Users can create shopping lists based on missing ingredients for a recipe.
- Users can track item quantities across pantry, fridge, freezer, or other storage locations.
- Users can generate shopping lists based on items that are expired, low in stock, or missing.
- Users can receive expiration-based recipe suggestions to help reduce food waste.
  
## Features

Current and features include:

- User registration and authentication
- Pantry inventory management
- Recipe browsing
- Saved recipes
- Ingredient matching between recipes and pantry inventory
- Recipe cards with ingredient availability indicators
- Admin-seeded global recipes
- User-specific data storage
- PostgreSQL database persistence
- Prisma-based database schema and migrations
- Responsive interface using React Bootstrap
- Local development support with PostgreSQL and pgAdmin

Additional features under development may include:

- Recipe ratings
- Average rating display on recipe cards
- “I made this” recipe usage tracking
- Trending or popular recipe sections
- Improved pantry quantity/unit conversion
- Better recipe filtering and sorting
- Expanded automated testing
- Improved deployment workflow

## Tech Stack

### Frontend

- [Next.js](https://nextjs.org/)
- React
- TypeScript
- React Bootstrap
- Bootstrap

### Backend

- Next.js App Router
- Server components
- Server actions / API routes
- NextAuth authentication

### Database

- PostgreSQL
- Prisma ORM
- Prisma Client
- Prisma Migrate

### Testing

- Playwright
- TestCafe

### Tooling / Deployment

- npm
- Git / GitHub
- Vercel

## Getting Started

These instructions explain how to run Shelf Awareness locally for development.

### Prerequisites

Before running the project, make sure the following are installed on your machine:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [pgAdmin 4](https://www.pgadmin.org/) optional, but recommended
- Visual Studio Code optional, but recommended

### Check that Node.js and npm are installed

node -v
npm -v

### Check that Git is installed

git --version

### Clone the repository

git clone https://github.com/YOUR_USERNAME/shelf-awareness-summer-2026.git

### Move into the project folder

cd shelf-awareness-summer-project-2026
Replace YOUR_USERNAME with your GitHub username.

### Install the project dependencies

npm install

### This project uses Prisma, so npm install may also run

prisma generate

If installation fails because of a missing database environment variable, create the .env file first using the environment variable setup below.

### Create a local PostgeSQL database

Download/Open pgAdmin (or other SQL software of your choice) and create a new local PostgreSQL database.
Recommended database name: shelf_awareness_fork

Suggested local settings:
Host: localhost
Port: 5432
Owner/User: postgres
Database: shelf_awareness_fork

### Create the environment file

Create a .env file in the root of the project.
Example local development .env:
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/shelf_awareness_fork?schema=public"
POSTGRES_PRISMA_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/shelf_awareness_fork?schema=public"

NEXTAUTH_SECRET="dev-secret-change-later"
NEXTAUTH_URL="http://localhost:3000"

RESEND_API_KEY="INSERT_YOUR_RESEND_API_KEY_HERE"

Replace YOUR_PASSWORD with your local PostgreSQL password.

Do not commit .env to GitHub. Make sure .gitignore includes:
.env
.env.local

### Email Verification Setup

Shelf Awareness uses email verification for new user accounts. Depending on the current email configuration, the app may use Resend and/or Gmail SMTP to send verification emails.

Create a `.env.local` file in the project root and add the required email variables.

#### Resend

If using Resend, create a Resend account, generate an API key, and add it to `.env`:

RESEND_API_KEY="your_resend_api_key_here"

### Gmail SMTP

If using Gmail SMTP, create a Google App Password and add the Gmail credentials to .env.local:
GMAIL_PASS should be a Google App Password, not the normal Gmail account password.

GMAIL_USER="your-email@gmail.com"
GMAIL_PASS="your-google-app-password"

MAIL_FROM_NAME="Shelf Awareness Support"
MAIL_FROM_EMAIL="your-email@gmail.com"

NEXT_PUBLIC_BASE_URL="http://localhost:3000"

### Run database migrations

Apply the Prisma migrations to your local database:
npx prisma migrate dev

Generate Prisma Client if needed:
npx prisma generate

Seed the database
npx prisma db seed

### Run the development server

Start the local development server:
npm run dev

Open the app in your browser:
http://localhost:3000


## Credits

Shelf Awareness was originally created as a group software engineering project. I would like to thank my original project teammates for their collaboration, contributions, and effort in building the first version of this application.

Original project contributors:

* Kent Burgess
* Rolando Cadiz
* Darilyn Evangelista
* Cade Kane
* Kacy Kuniyoshi
* Royce Jarvy Uy
