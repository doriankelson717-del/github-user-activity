const username =  process.argv[2];

if(!username) {
    console.log("Please provide a Github username.");
    process.exit(1);
}

console.log(`Fetching activity for: ${username}`)