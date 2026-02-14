AI SaaS Website Assessment.

This is a responsive landing page built using HTML5, Bootstrap 5, SCSS, and JavaScript. Animations are implemented using GSAP and ScrollTrigger.

Project Structure:

index.html – Main page
assets/css/ – Compiled CSS files
assets/scss/ – SCSS source files
assets/js/ – JavaScript files and libraries
assets/img/ – Images

How to Run Locally:
You can open index.html directly in your browser, but for best results (proper loading of assets and animations), run it using VS Code Live Server.

Steps:
1.) Open the project folder in VS Code
2.) Install the Live Server extension
3.) Right-click index.html → Open with Live Server

SCSS Compilation (if you edit styles):

Compile once:
sass assets/scss/style.scss assets/css/style.css --style compressed

Watch mode:
sass --watch assets/scss/style.scss assets/css/style.css --style compressed