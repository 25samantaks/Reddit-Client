# Reddit Client

A browser app that shows posts from different subreddits in separate, customizable lanes.

## Features
- Add a lane with the **+** button (the subreddit is checked first)
- Refresh or delete each lane
- Each post shows its vote count, title and author
- Loading messages and error messages
- Lanes are saved in localStorage and come back after reloading the page

## Tech Used
- HTML
- CSS
- JavaScript (no libraries, nothing to install)

## How to Run
1. Open this folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**, or click **Go Live** at the bottom of the window.
3. You can also just double-click `index.html` to open it in your browser.

## How to Use
1. Click **+**.
2. Type a subreddit name, for example `javascript`.
3. Click **Add Subreddit**.
4. Use **↻** to reload a lane and **✕** to delete it.

## About the Data
The app first tries Reddit's JSON feed:

```
https://www.reddit.com/r/{subreddit}.json
```

### What to search

Reddit has blocked anonymous access to these feeds, so when the request fails the app shows built-in sample data and a yellow notice.
Try any of these names:

| Type this | What you get |
|---|---|
| `learnprogramming` | Questions and tips for beginners learning to code |
| `javascript` | JavaScript news and discussion |
| `python` | Python tips and projects |
| `webdev` | Web development help |
| `reactjs` | React questions and examples |
| `css` | CSS layouts and tricks |
| `node` | Node.js and backend discussion |

## Topics Learnt
- HTML, CSS and JavaScript
- API integration with `fetch`
- DOM manipulation
- Asynchronous programming (`async` and `await`)
- localStorage
- Loading and error states

## Folder Structure
```
├── index.html   the page
├── style.css    the design
└── script.js    the behaviour
```
