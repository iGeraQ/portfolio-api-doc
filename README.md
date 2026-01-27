# Api Doc Portfolio - New Year, New You Challenge

![Portfolio Banner](https://img.shields.io/badge/Status-Completed-success) ![License](https://img.shields.io/badge/License-MIT-blue)

This is a submission for the **New Year, New You Portfolio Challenge** Presented by Google AI.

## About Me

I'm a software engineer based in Mexico, with a strong focus on backend web development using Python. I also have a growing interest in frontend technologies and large language models (LLMs). This portfolio reflects that mix through a UI inspired by API documentation styles commonly seen in tools like Swagger and Postman.

## Key Features

- **API Documentation Aesthetic**: designed to look like a technical documentation site.
- **Data-Driven**: The entire portfolio is content-managed via a single JSON file.
- **Command Palette**: Navigation via a terminal-like command interface.
- **Responsive Design**: Mobile-friendly layout.
- **Dark Mode**: Syntax-highlighting inspired color themes.

## Tech Stack

- **Frontend**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Google Cloud Run](https://cloud.google.com/run)
- **AI Tools**: Gemini, Antigravity IDE

## Getting Started

To use this template for your own portfolio:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/iGeraQ/portfolio-api-doc.git
    cd portfolio-api-doc
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run locally:**
    ```bash
    npm run dev
    ```

## Configuration

This portfolio is designed to be easily customizable without touching the code. All personal data is stored in `src/data/data.json`.

Modify `src/data/data.json` to update:
- **Profile**: Name, bio, location, socials.
- **Tech Stack**: List of technologies with icons and colors.
- **Work Experience**: Your career history.
- **Education**: Degrees and certificates.
- **Projects**: Showcase of your work.

Example `data.json` snippet:
```json
{
  "profile": {
    "name": "Your Name",
    "role": "Software Engineer",
    "bio": "..."
  },
  ...
}
```

## How I Built It

My goal for this hackathon was to create a portfolio with a distinctive style and environment that represents me as a developer. I wanted to use a technical theme without alienating non-technical users, so I designed the portfolio around an API documentation aesthetic.

Another key requirement was maintainability. The entire portfolio is driven by a single JSON file that contains all the personal data displayed on the site, making it easy to update or extend without touching the core code.

This portfolio was developed using React and TypeScript to ensure scalability and type safety, combined with Tailwind CSS to quickly iterate on UI while maintaining visual consistency.

The main tools used during the hackathon were Gemini, Antigravity IDE (Gemini 3 Pro), and Google Cloud Run. Gemini acted as a creative assistant for prompt engineering and storytelling, Antigravity Agents behaved like a senior frontend reviewer—helping with refactoring, bug fixing, and UI/UX feedback—and Cloud Run was used for deployment.

## Prompt Engineering & AI Collaboration

Prior to starting the project, I reviewed a prompt engineering document published by Google scientists. I applied those concepts while working with Gemini, refining prompts using techniques such as one-shot, step-back, and tree-of-thoughts to initialize the project, configure it, evaluate the code, and improve the JSON data structure.

### Example Prompts

#### 1. Refactor Resume Page to Fetch Data from JSON

*Context:* Shifting to a data-driven architecture.
*Task:* Refactor the "Resume/IDE Viewer" page to dynamically load content from `data.json`.

#### 2. UX Audit for Non-Technical Users

*Role:* Senior UX Researcher.
*Task:* Perform a Heuristic Evaluation to ensure the "API Documentation" theme doesn't confuse non-technical recruiters.

## What I'm Most Proud Of

I'm proud of how this project turned the portfolio itself into an experiment. Instead of focusing only on visuals, I treated it as a system: maintainable, extensible, and driven by data. Designing the entire site around a single JSON source allowed me to iterate quickly.

I'm also especially proud of how I used AI as a collaborator. By refining prompts and applying techniques, I was able to use Gemini and Antigravity Agents as creative and technical reviewers.

## License

This project is open source and available under the [MIT License](LICENSE).
