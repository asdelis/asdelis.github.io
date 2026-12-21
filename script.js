let originalContent = null;

async function loadProject(projectName) {
    const contentDiv = document.getElementById("content");

    try {
        const response = await fetch(`projects/${projectName}.html`);
        if (!response.ok) {
            throw new Error("Project not found");
        }

        const content = await response.text();

        if (!originalContent) {
            originalContent = contentDiv.innerHTML;
        }

        contentDiv.innerHTML = `
            <a href="#work" class="back-btn">← All projects</a>
            <div class="project-content">
                ${content}
            </div>
        `;

        contentDiv.querySelector(".back-btn").addEventListener("click", (event) => {
            event.preventDefault();
            showProjectList();
        });

        document.getElementById("work").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
        console.error("Error loading project:", error);
        contentDiv.innerHTML = `
            <a href="#work" class="back-btn">← All projects</a>
            <div class="project-content">
                <h3>Project not found</h3>
                <p>This write-up could not be loaded. Please try again later.</p>
            </div>
        `;
    }
}

function showProjectList() {
    if (originalContent) {
        document.getElementById("content").innerHTML = originalContent;
        document.getElementById("work").scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project]");
    if (!trigger) {
        return;
    }
    event.preventDefault();
    loadProject(trigger.dataset.project);
});
