# GitHub User Activity CLI

A simple command-line tool that fetches and displays a GitHub user's recent public activity.

## Requirements

- Node.js (no external libraries required)

## Usage

```bash
node github-activity.js <username>
```

Example:

```bash
node github-activity.js doriankelson717-del
```

## What it does

- Accepts a GitHub username from the command line.
- Fetches the user's recent public events from the GitHub API.
- Displays the most recent events in a readable format, such as:
  - Pushed N commits to owner/repo
  - Opened an issue in owner/repo
  - Starred owner/repo
  - Created a repository
  - Forked a repository
  - Published a release

## Error handling

- Shows a usage message if no username is provided.
- Displays “User not found” for invalid usernames.
- Handles API errors and rate limits gracefully.

## API

Uses the GitHub REST API endpoint:

```text
https://api.github.com/users/{username}/events/public
```

Unauthenticated requests are limited to 60 requests per hour per IP address.

## Project URL 
https://roadmap.sh/projects/github-user-activity