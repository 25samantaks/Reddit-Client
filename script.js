// ---------- 1. Sample data (used if Reddit blocks the request) ----------
// Reddit has stopped allowing anonymous access to its .json feeds,
// so the app falls back to this sample data and tells the user.
const SAMPLE = {
  learnprogramming: [
    { score: 431, title: 'How I learned to code in 6 months', author: 'code_newbie' },
    { score: 312, title: 'Best way to practice loops?', author: 'loop_lover' },
    { score: 215, title: 'What is the difference between == and ===?', author: 'js_student' },
    { score: 98, title: 'Free resources for learning Python', author: 'helpful_dev' },
    { score: 54, title: 'Should I learn Java or C# first?', author: 'confused_coder' },
  ],
  javascript: [
    { score: 802, title: 'ES2026 features you should know', author: 'jsfan' },
    { score: 567, title: 'Understanding async and await', author: 'promise_keeper' },
    { score: 340, title: 'Why does [] + {} give a strange result?', author: 'quirky_dev' },
    { score: 120, title: 'Show: my first Express project', author: 'node_beginner' },
    { score: 77, title: 'fetch() vs axios: which to use?', author: 'api_user' },
  ],
  python: [
    { score: 650, title: 'Python tips for absolute beginners', author: 'snake_case' },
    { score: 410, title: 'List comprehensions explained simply', author: 'pythonista' },
    { score: 266, title: 'FastAPI vs Flask in 2026', author: 'web_dev' },
    { score: 143, title: 'How do virtual environments work?', author: 'env_learner' },
    { score: 61, title: 'Reading CSV files with pandas', author: 'data_fan' },
  ],
  webdev: [
    { score: 920, title: 'CSS Grid and Flexbox cheat sheet', author: 'css_wizard' },
    { score: 511, title: 'How do I centre a div?', author: 'layout_help' },
    { score: 305, title: 'Portfolio feedback please', author: 'junior_dev' },
    { score: 189, title: 'localStorage vs cookies', author: 'storage_nerd' },
    { score: 72, title: 'Is it worth learning React first?', author: 'framework_fan' },
  ],
  reactjs: [
    { score: 705, title: 'Understanding useState with simple examples', author: 'hook_helper' },
    { score: 448, title: 'When should I use useEffect?', author: 'react_newbie' },
    { score: 290, title: 'Project ideas to practise React', author: 'component_coder' },
    { score: 156, title: 'Props vs state: what is the difference?', author: 'ui_learner' },
    { score: 83, title: 'Show: my to-do app built with React', author: 'first_app_dev' },
  ],
  css: [
    { score: 860, title: 'A visual guide to CSS Flexbox', author: 'flex_master' },
    { score: 532, title: 'Why is my margin not working?', author: 'spacing_help' },
    { score: 377, title: 'Dark mode with CSS variables', author: 'theme_builder' },
    { score: 201, title: 'Responsive design without media queries', author: 'layout_pro' },
    { score: 94, title: 'Best way to learn CSS animations?', author: 'motion_fan' },
  ],
  node: [
    { score: 598, title: 'Building your first REST API with Express', author: 'api_builder' },
    { score: 389, title: 'How does the event loop work?', author: 'loop_explainer' },
    { score: 245, title: 'npm vs yarn vs pnpm in 2026', author: 'package_fan' },
    { score: 132, title: 'Connecting Node.js to MongoDB', author: 'db_learner' },
    { score: 68, title: 'Why do I get EADDRINUSE on port 3000?', author: 'port_stuck' },
  ],
};

// ---------- 2. Get posts for a subreddit ----------
// Returns { posts: [...], isSample: true/false }
async function getPosts(name) {
  try {
    const response = await fetch('https://www.reddit.com/r/' + name + '.json?limit=10');
    if (!response.ok) {
      throw new Error('Reddit said ' + response.status);
    }
    const json = await response.json();
    const items = json.data.children;
    if (items.length === 0) {
      throw new Error('Empty subreddit');
    }
    const posts = items.map(function (item) {
      return {
        score: item.data.score,
        title: item.data.title,
        author: item.data.author,
        url: 'https://www.reddit.com' + item.data.permalink,
      };
    });
    return { posts: posts, isSample: false };
  } catch (error) {
    // Reddit did not answer: use sample data if we have some for this name
    if (SAMPLE[name.toLowerCase()]) {
      return { posts: SAMPLE[name.toLowerCase()], isSample: true };
    }
    throw new Error('Could not load r/' + name + '. It may not exist, or Reddit blocked the request.');
  }
}

// ---------- 3. Saved lanes (localStorage keeps them after reload) ----------
let savedNames = [];
try {
  savedNames = JSON.parse(localStorage.getItem('lanes')) || [];
} catch (error) {
  savedNames = [];
}

function saveNames() {
  localStorage.setItem('lanes', JSON.stringify(savedNames));
}

// ---------- 4. Build a lane on the page ----------
const lanesBox = document.getElementById('lanes');

function makeLane(name) {
  const lane = document.createElement('div');
  lane.className = 'lane';
  lane.innerHTML =
    '<div class="lane-header">' +
      '<span>r/' + name + '</span>' +
      '<span><button class="refresh" title="Refresh">&#8635;</button>' +
      '<button class="delete" title="Delete">&#10005;</button></span>' +
    '</div>' +
    '<div class="body"></div>';

  lane.querySelector('.refresh').onclick = function () {
    fillLane(lane, name);
  };
  lane.querySelector('.delete').onclick = function () {
    lane.remove();
    savedNames = savedNames.filter(function (n) { return n !== name; });
    saveNames();
  };

  lanesBox.appendChild(lane);
  return lane;
}

// Loads the posts into a lane (shows Loading..., then posts or an error)
async function fillLane(lane, name) {
  const body = lane.querySelector('.body');
  body.innerHTML = '<div class="message">Loading...</div>';
  try {
    const result = await getPosts(name);
    showPosts(body, result);
  } catch (error) {
    body.innerHTML = '';
    const msg = document.createElement('div');
    msg.className = 'message error';
    msg.textContent = error.message;
    body.appendChild(msg);
  }
}

function showPosts(body, result) {
  body.innerHTML = '';
  if (result.isSample) {
    const notice = document.createElement('div');
    notice.className = 'notice';
    notice.textContent = 'Sample data: Reddit blocked live access.';
    body.appendChild(notice);
  }
  result.posts.forEach(function (post) {
    const row = document.createElement('div');
    row.className = 'post';

    const score = document.createElement('div');
    score.className = 'score';
    score.textContent = post.score;

    const text = document.createElement('div');
    const title = document.createElement('a');
    title.textContent = post.title;           // textContent keeps it safe
    if (post.url) {
      title.href = post.url;
      title.target = '_blank';
    }
    const author = document.createElement('span');
    author.className = 'author';
    author.textContent = 'by ' + post.author;

    text.appendChild(title);
    text.appendChild(author);
    row.appendChild(score);
    row.appendChild(text);
    body.appendChild(row);
  });
}

// ---------- 5. The popup ----------
const popup = document.getElementById('popup');
const nameInput = document.getElementById('nameInput');
const popupMessage = document.getElementById('popupMessage');

document.getElementById('openPopup').onclick = function () {
  nameInput.value = '';
  popupMessage.textContent = '';
  popup.classList.remove('hidden');
  nameInput.focus();
};
document.getElementById('cancelBtn').onclick = function () {
  popup.classList.add('hidden');
};

document.getElementById('addBtn').onclick = async function () {
  // Clean the name: "/r/JavaScript" becomes "JavaScript"
  const name = nameInput.value.trim().replace(/^\/?r\//i, '');

  if (!/^[A-Za-z0-9_]{2,21}$/.test(name)) {
    popupMessage.textContent = 'Use 2-21 letters, numbers or underscores.';
    return;
  }
  if (savedNames.some(function (n) { return n.toLowerCase() === name.toLowerCase(); })) {
    popupMessage.textContent = 'That lane is already added.';
    return;
  }

  popupMessage.style.color = '#64748b';
  popupMessage.textContent = 'Checking...';
  try {
    const result = await getPosts(name);       // this also checks it exists
    const lane = makeLane(name);
    showPosts(lane.querySelector('.body'), result);
    savedNames.push(name);
    saveNames();
    popup.classList.add('hidden');
  } catch (error) {
    popupMessage.style.color = '#dc2626';
    popupMessage.textContent = error.message;
  }
};

// ---------- 6. When the page opens, restore saved lanes ----------
savedNames.forEach(function (name) {
  fillLane(makeLane(name), name);
});
