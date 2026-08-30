// Start the story
function startStory() {
    const story = document.getElementById("story");

    story.style.display = "block";

    setTimeout(() => {
        story.scrollIntoView({
            behavior: "smooth"
        });
    }, 100);
}


// Reveal the final message
function reveal() {
    const secret = document.getElementById("secret");

    secret.style.display = "block";

    setTimeout(() => {
        secret.scrollIntoView({
            behavior: "smooth"
        });
    }, 200);
}