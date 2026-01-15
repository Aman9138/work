const blogs = [
    {
        title: "New ‘Learning’ Normal: How Gamification in BPM Training is Redefining Motivation",
        excerpt: "There was a time when BPM training involved PowerPoint pesentations, a trainer, a group of trainees, and lectures that would...",
        author: "Naveen Krishna"
    },
    {
        title: "7 Reasons Investing in BPMs Services Is Important for Gen Z Entrepreneurs",
        excerpt: "84% of Gen Z entrepreneurs plan to own a business in five years. Here’s what that number suggests: The zillenial...",
        author: "Naveen Krishna"
    },
    {
        title: "From TikTok to Instagram, Why Social Media Customer Support Has Become the New Normal for Brands?",
        excerpt: "Customer service is living quite a fancy life on social media. After all, over 67% of the global population is...",
        author: "Naveen Krishna"
    }
];

const container = document.getElementById("blogContainer");

blogs.forEach(blog => {
    const card = document.createElement("div");
    card.className = "blog-card";

    card.innerHTML = `
        <h2>${blog.title}</h2>
        <p>${blog.excerpt}</p>
        <span class="author">By ${blog.author}</span><br>
        <a href="#" class="read-more">Read More →</a>
    `;

    container.appendChild(card);
});
