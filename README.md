
# HomeHub – Your Home, Your Ideas

## 1. Project Overview

HomeHub is a responsive home improvement and DIY community website prototype. It helps users discover home improvement ideas, explore projects, search for inspiration and save projects they are interested in.

The prototype was developed as part of the COM4113 Tech Stack module at Leeds Trinity University.

The project uses HTML, CSS and JavaScript, with mock project data and browser-based interactions. It does not use a live server or database.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and semantic content |
| CSS3 | Styling, responsive layouts and animations |
| JavaScript | Search, filtering, bookmarks and form interactions |
| LocalStorage | Saving bookmarked project IDs in the browser |
| Unsplash | External project photography |
| Visual Studio Code | Development environment |
| Google Chrome | Testing and debugging |

## 3. Implemented Features

The following features were implemented in the prototype:

| Feature ID | Feature | Implementation |
|---|---|---|
| F01 | Homepage | HomeHub landing page and introductory content |
| F02 | Category browsing | Filter projects by DIY, Gardening and Interior |
| F03 | Keyword search | Search projects by title, description and category |
| F05 | Project details | View project descriptions, materials and estimated costs |
| F06 | Submit an idea | Validated form that adds an idea to the displayed project list |
| F08 | Responsive navigation | Mobile navigation menu |
| F15 | Cost and materials | Project materials and estimated cost information |
| F16 | Bookmark projects | Save and remove projects using browser LocalStorage |

These features demonstrate the main functionality of the HomeHub concept.

## 4. Features Not Implemented

The following functionality would require further development:

- Secure user registration and authentication.
- Permanent storage of submitted ideas.
- Real-time community discussions.
- User profiles.
- Real product and tradesperson integrations.
- Server-side personalised recommendations.
- Cloud-based image uploads.

The current prototype uses mock data and does not provide real user accounts or backend services.

## 5. Installation and Usage

### Requirements

- A computer with a modern web browser.
- Visual Studio Code or another code editor.
- Internet connection for externally hosted photographs and Google Fonts.

### Installation

1. Download or extract the HomeHub project folder.
2. Open the folder in Visual Studio Code.
3. Ensure that the following files are present:

   - index.html
   - style.css
   - script.js

4. Open index.html in a web browser.

### How to use HomeHub

- Use the navigation menu to explore the website.
- Select a category to filter projects.
- Enter keywords in the search box.
- Select View Details to see project information.
- Select Save Project to bookmark a project.
- Use the Saved Projects section to remove bookmarks.
- Submit a new idea using the Share My Idea form.

## 6. Testing and Evidence

Testing was carried out using Google Chrome.

### Functional testing

| Test | Expected result | Result |
|---|---|---|
| Category filtering | Projects change according to selected category | Passed |
| Keyword search | Matching projects are displayed | Passed |
| Project details | Materials and estimated costs appear | Passed |
| Bookmarking | Projects can be saved | Passed |
| Bookmark persistence | Saved bookmarks remain after refreshing | Passed |
| Idea submission | Submitted idea appears in project list | Passed |

### Responsive testing

The website was tested using Chrome Developer Tools mobile device simulation.

Tests included:

- Header and logo visibility.
- Mobile navigation button.
- Opening and closing the navigation menu.
- Project card layout on mobile screens.

All four mobile responsiveness tests passed.

### Testing limitations

Testing was performed on a limited set of devices using browser simulation. Further testing on physical mobile devices and additional browsers would improve confidence.

Screenshots of the completed tests should be included with the assessment evidence.

## 7. Front-end Technology Justification

HTML5 was selected to provide a semantic and accessible structure for the website.

CSS3 was used for visual presentation, responsive layouts, hover effects and animations. Media queries allow the layout to adapt to smaller screens.

JavaScript was selected because it provides client-side interactivity without requiring a complex development environment. It supports category filtering, keyword search, project details, bookmarks and form validation.

This combination was appropriate for a front-end prototype because it is lightweight, accessible to beginners and suitable for demonstrating the required interactions.

## 8. Proposed Back-end Technology

For a future production version, Node.js with Express could be used as the server-side framework, with PostgreSQL as the relational database.

### Comparison of possible back-end technologies

| Technology | Advantages | Limitations |
|---|---|---|
| Node.js with Express | JavaScript across front-end and back-end; flexible API development | Requires additional security and architecture decisions |
| Django | Built-in authentication, administration and ORM | Uses Python, requiring a separate programming language |
| Laravel | Structured PHP framework with database and authentication support | Requires PHP knowledge and a different development environment |

### Recommended approach

Node.js with Express is proposed because the current prototype already uses JavaScript. This would make it easier to reuse programming knowledge across the application.

PostgreSQL is recommended because HomeHub could contain related records for users, projects, categories, comments and bookmarks.

A future system could use:

- Node.js and Express for REST API endpoints.
- PostgreSQL for persistent data storage.
- Secure password hashing and authentication.
- Server-side validation and authorisation.
- Cloud storage for project photographs.

These technologies are proposed for future development and have not been implemented in this prototype.

## 9. Future Enhancements

Possible post-MVP improvements include:

- User registration and login.
- Personal user profiles.
- Community comments and discussions.
- Ratings and helpful votes.
- Permanent project submissions.
- Advanced project recommendations.
- Image uploads and project galleries.
- Improved accessibility testing.
- Backend integration and database persistence.

## 10. Version Control

Git is intended to be used for version control.

Repository URL: [Insert your GitHub repository URL]

Git commit history and repository screenshots should be added as evidence after version control has been configured.

## 11. Generative AI Declaration

ChatGPT was used as an AI assistance tool during development.

Its assistance included:

- Explaining HTML, CSS and JavaScript concepts.
- Helping plan the website structure and development steps.
- Generating and explaining code used in the prototype.
- Troubleshooting JavaScript errors.
- Suggesting design improvements and testing procedures.

The generated code was incorporated into the prototype and tested by the student.

The student should review, understand and take responsibility for the submitted implementation.

AI assistance should be acknowledged in accordance with the university's assessment requirements.

## 12. Project Limitations

- The application does not have a live backend.
- Submitted ideas are held in JavaScript memory and disappear when the page is refreshed.
- Bookmarks are stored locally in the browser.
- Project information is demonstration content.
- External images require an internet connection.
- No real authentication or secure user accounts are provided.

## 13. Conclusion

HomeHub demonstrates a responsive front-end prototype for a home improvement and DIY community platform.

The implementation demonstrates interactive project discovery, searching, filtering, project details, bookmarks and idea submission.

The project provides a foundation for future development using a dedicated back-end framework and database.
