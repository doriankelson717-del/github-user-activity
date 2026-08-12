const username = process.argv[2];

if (!username) {
  console.log("Please provide a username");
  console.log("Example: node github-activity.js doriankelson717-del");
  process.exit(1);
}

const url = `https://api.github.com/users/${username}/events/public`;

async function fetchActivity() {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "github-user-activity-cli",
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        console.log("User not found.");
      } else if (response.status === 403) {
        console.log("API rate limit exceeded. Try again later.");
      } else {
        console.log(`API error: ${response.status}`);
      }
      process.exit(1);
    }

    const events = await response.json();

    if (events.length === 0) {
      console.log(`No public activity found for ${username}`);
      return;
    }

    const eventsToShow = events.slice(0, 10);

    console.log(`Recent activity for ${username}: \n`);

    eventsToShow.forEach((event) => {
      const repo = event.repo.name;
      const type = event.type;
      const payload = event.payload;

      if (type === "PushEvent") {
        const commitCount = payload.commits ? payload.commits.length : 1;
        console.log(`- Pushed ${commitCount} commit(s) to ${repo}`);
      } else if (type === "IssuesEvent") {
        const action = payload.action;
        console.log(`- ${action} an issue in ${repo}`);
      } else if (type === "PullRequestEvent") {
        const action = payload.action;
        console.log(`- ${action} a pull request in ${repo}`);
      } else if (type === "WatchEvent") {
        const action = payload.action;
        console.log(`- ${action} ${repo}`);
      } else if (type === "CreateEvent") {
        const refType = payload.ref_type;
        console.log(`- Created ${refType} in ${repo}`);
      } else if (type === "ForkEvent") {
        console.log(`- Forked ${repo}`);
      } else if (type === "ReleaseEvent") {
        const action = payload.action;
        console.log(`- ${action} a release in ${repo}`);
      } else {
        console.log(`- ${type} in ${repo}`);
      }
    });
  } catch (error) {
    console.log("Network error:", error.message);
    process.exit(1);
  }
}

fetchActivity();

console.log(`Fetching activity for: ${username}`);
