const username =  process.argv[2];

if(!username) {
    console.log("Please provide a Github username.");
    process.exit(1);
}

const url = `https://api.github.com/users/${username}/events/public`;

async function fetchActivity() {
    try {
        const response = await fetch(url, {
            headers: {
                "User-Agent":"github-user-activity-cli"
            }
        });

        if(!response.ok) {
            if (response.status === 404) {
                console.log("User not found.")
            } else {
                console.log(`API error: ${response.status}`);
            }
            process.exit(1);
        }

        const events = await response.json();
        console.log(`Found ${events.length} events for {username}.`);
    } catch (error) {
        console.log("Network error:", error.message);
        process.exit(1);
    }
}

fetchActivity();

console.log(`Fetching activity for: ${username}`)