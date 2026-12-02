# HomeHub – Community Home Improvement Platform

## 1. Project Overview

HomeHub is a community-driven home improvement platform designed to help homeowners and residents discover, share and explore DIY ideas, home improvement tips and practical project guides.

The platform provides an accessible and responsive interface where users can browse projects, search for ideas, view project details, submit their own suggestions and save useful projects.

This project was developed as a front-end prototype using HTML, CSS and JavaScript, with mock project data and browser LocalStorage.

## 2. Project Objectives

The main objectives of HomeHub are:

- Provide a simple and user-friendly home improvement platform.
- Allow users to browse projects by category.
- Enable keyword-based project searching.
- Display useful project information and details.
- Allow users to submit new ideas.
- Provide bookmarking functionality.
- Ensure the website works across desktop and mobile devices.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Provides the structure and content of the website. |
| CSS3 | Handles styling, layouts, animations and responsive design. |
| JavaScript | Implements interactive features and website functionality. |
| LocalStorage | Stores selected browser data, such as saved projects. |
| Visual Studio Code | Used for writing and editing project files. |
| Git and GitHub | Used for version control and source-code management. |
| Unsplash | Provides illustrative images for the website. |

## 4. Minimum Viable Product (MVP) Features

The following features were selected for the HomeHub MVP:

| Feature ID | Feature | Description |
|---|---|---|
| F01 | Homepage | Displays the main HomeHub interface and featured content. |
| F02 | Category Browsing | Allows users to explore projects through different categories. |
| F03 | Keyword Search | Enables users to find projects using keywords. |
| F05 | Project Details | Displays additional information about selected projects. |
| F06 | Submit an Idea | Allows users to submit a home improvement idea through a form. |
| F08 | Responsive Navigation | Provides navigation suitable for desktop and mobile screens. |
| F15 | Cost and Materials | Displays project-related materials and cost information. |
| F16 | Bookmarks | Allows users to save projects for later access. |

These features were selected to provide the essential browsing, discovery and interaction experience of HomeHub.

The prototype uses mock data and browser-based functionality. It does not provide a production backend, genuine user authentication or permanent server-side storage.

## 5. Installation and Usage Instructions

### Requirements

- A computer with a modern web browser.
- Visual Studio Code (recommended).
- The HomeHub project files.

### Project Files

The project contains the following main files:

- `index.html` – Main website structure.
- `style.css` – Website styling and responsive layouts.
- `script.js` – Interactive functionality.
- `README.md` – Project documentation.

### How to Run the Project

1. Download or clone the HomeHub repository from GitHub.
2. Extract the project files if downloaded as a ZIP.
3. Open the HomeHub folder in Visual Studio Code.
4. Open `index.html`.
5. Run the file using a browser or the VS Code Live Server extension.
6. Explore the available categories, search for projects, view project details, submit ideas and save bookmarks.

No backend installation or database configuration is required.

## 6. Testing and Evidence

The HomeHub prototype was tested to check its main functionality and responsiveness.

### 6.1 Functional Testing

| Test | Expected Result | Result |
|---|---|---|
| Category browsing | Users can browse projects by category. | Passed |
| Keyword search | Relevant projects are displayed for search terms. | Passed |
| Project details | Users can access additional project information. | Passed |
| Bookmarking | Users can save projects. | Passed |
| LocalStorage | Saved browser data remains available after refreshing. | Passed |
| Idea submission | Users can submit an idea through the website form. | Passed |

### 6.2 Responsive Design Testing

| Test | Expected Result | Result |
|---|---|---|
| Header and logo | Display correctly on different screen sizes. | Passed |
| Mobile navigation | Mobile navigation is displayed appropriately. | Passed |
| Navigation menu | The mobile menu opens and functions correctly. | Passed |
| Project cards | Project cards adjust to smaller screen sizes. | Passed |

Testing was carried out using a desktop browser and mobile-sized browser viewports.

Screenshots and other supporting evidence should be included with the final project submission where available.

## 7. Technology Selection and Justification

### 7.1 Front-End Technologies

**HTML5**

HTML5 was selected because it provides a standard structure for web pages and supports semantic elements that improve organisation and accessibility.

**CSS3**

CSS3 was selected to create the visual design, responsive layouts, transitions and animations. It allows the interface to adapt to different screen sizes without requiring separate websites.

**JavaScript**

JavaScript was selected because it provides interactive functionality, including searching, category browsing, form interactions and bookmarking.

**LocalStorage**

LocalStorage was used to retain selected information in the user's browser. It provides a simple way to demonstrate data persistence in a front-end prototype without requiring a server.

### 7.2 Proposed Back-End Technologies

Although the current assessment prototype does not require a working backend, a future production version of HomeHub could use a server-side framework and database.

**Node.js and Express.js**

Node.js with Express.js is recommended for the backend because it supports JavaScript across both the front end and back end. It can provide REST APIs, handle user requests and connect the application to a database.

**PostgreSQL**

PostgreSQL is recommended as the database because it is a reliable relational database system. It could store user accounts, project submissions, comments, ratings and bookmarks.

### 7.3 Alternative Back-End Frameworks

- **Django:** A Python-based framework that provides built-in features for authentication, database management and administration.
- **Laravel:** A PHP framework that provides structured application development and database integration.
- **Node.js with Express.js:** Offers flexibility and allows JavaScript to be used throughout the application.

Node.js with Express.js and PostgreSQL is the preferred future architecture because it provides flexibility, scalability and a consistent JavaScript development environment.

## 8. Legal, Ethical and Accessibility Considerations

### Legal Considerations

- Images and other third-party resources should be used in accordance with their licences and usage conditions.
- User-submitted content should be handled responsibly.
- A future production version should comply with applicable data protection requirements, including UK GDPR.

### Ethical Considerations

- The platform should provide accurate and responsible home improvement information.
- Users should be encouraged to seek qualified professionals for potentially dangerous electrical, gas and structural work.
- Personal information should not be exposed without permission.
- Mock features should not be presented as genuine authentication or secure online storage.

### Accessibility Considerations

- Use clear navigation and readable content.
- Maintain appropriate colour contrast.
- Provide descriptive alternative text for meaningful images.
- Use accessible form labels and controls.
- Ensure the layout adapts to different screen sizes.

Further accessibility testing should be carried out before a production release.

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

## 10. Project Plan

The HomeHub project was developed through the following stages:

- **Planning:** Reviewed the assessment requirements and identified the main user needs and MVP features.
- **Design:** Planned the website structure, navigation, content layout and responsive design.
- **Development:** Created the HTML structure, CSS styling and JavaScript functionality.
- **Testing:** Tested the main website features and checked responsiveness on desktop and mobile screens.
- **Documentation:** Prepared the README, technology justification and version-control evidence.
- **Submission:** Reviewed the project files and prepared the final submission package.

The project was developed incrementally, with testing and improvements carried out throughout the development process.

## 11. Version Control

Git was used for version control throughout the development of HomeHub.

- **Repository:** https://github.com/Aadh4rsh/HomeHub
- **Branch:** `main`
- **Initial commit:** `Initial commit - HomeHub project`
- **Status:** The project files have been successfully pushed to GitHub.
- **Verification:** The repository contains the main project files, and the local working tree is clean and up to date with the remote repository.

GitHub repository: https://github.com/Aadh4rsh/HomeHub

## 12. Generative AI Declaration

Generative AI tools, including ChatGPT, were used during the development of HomeHub to support planning, explain technical concepts, assist with code development, troubleshoot errors and suggest improvements.

The project was reviewed and tested during development. AI-generated suggestions were used as assistance rather than being treated as a substitute for understanding, implementation and testing.

## 13. Project Limitations

The current HomeHub submission is a front-end prototype. Some limitations include:

- No production backend or server-side database.
- No genuine user registration or authentication.
- User information is not synchronised between devices.
- LocalStorage data is limited to the individual browser.
- No permanent server-side project submissions.
- No real-time community discussions or moderation.

These limitations could be addressed through future backend development and database integration.

## 14. Conclusion

HomeHub demonstrates a responsive and interactive front-end prototype for a community-driven home improvement platform.

The project combines HTML5, CSS3 and JavaScript to provide browsing, searching, project information, idea submission and bookmarking functionality.

The prototype establishes a foundation for future development, where backend integration, user accounts, community features and database persistence could be introduced.