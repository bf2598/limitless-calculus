# Prompt Log

## 1. Project setup (2026-12-12)

**Prompt:**

> Create a CLAUDE.md file in this folder with these rules: (1) Keep a PROMPT_LOG.md file, and after every prompt I give you, update it with the prompt text and a brief explanation of what we achieved. (2) Keep a FEATURES.md file, and every time we finish a component, update it with a checkmark and a brief description of how it works. (3) When I say we're done, generate a professional README.md with a 'Getting Started' section, a full feature list, and a project summary. Then read my site files. This site was hand-coded by me, so create FEATURES.md listing the existing features as hand-built, and log everything we add from now on as AI-assisted.

**What we achieved:** Created `CLAUDE.md` with the project rules, read all the site code, and listed the existing features in `FEATURES.md` as hand-built. Found that `concepts.html` and `practice.html` are cut off at the end and recorded that under Known issues. No site code was changed.

## 2. Rebuild the missing page endings (2026-12-12)

**Prompt:**

> Yes, rebuild them

**What we achieved:** Finished the Integrals lesson in `concepts.html` and restored the missing footer and script tags on `concepts.html` and `practice.html`. All the existing hand-written code was kept as it was. Tested both pages in a browser: the show/hide answers button, back-to-top button and footer year work. Logged the additions as AI-assisted in `FEATURES.md`.

## 3. Add the Gaussian integral to Home (2026-12-12)

**Prompt:**

> on the index.html add the integral.jpg and create a description for it. Use jquery to enhance it.

**What we achieved:** Added a section to `index.html` with `integral.jpg` and a description of the Gaussian integral. Used jQuery to fade the image in on scroll and to add a slider that shows the area under the curve approaching √π. Tested it in a browser at desktop and mobile sizes.

## 4. New examples on Concepts (2026-12-12)

**Prompt:**

> on the concepts.html enhance and change the derivatives. limits and integrals examples

**What we achieved:** Replaced the examples in `concepts.html` with six new worked examples, two per topic, and updated the examples in the derivative rules table. Used jQuery to reveal each example one step at a time. Tested every example in a browser, and checked the layout at desktop and mobile sizes.

## 5. Check GitHub (2026-12-12)

**Prompt:**

> make sure grubhit is on

**What we achieved:** Read "grubhit" as GitHub and checked the setup. GitHub isn't connected yet: the project isn't a Git repository and has no GitHub remote. Nothing was changed; next steps are waiting on the user.

## 6. Set up Git (2026-12-12)

**Prompt:**

> Yes, set up Git

**What we achieved:** Turned the project folder into a Git repository with a `main` branch, added a `.gitignore` for macOS system files, and prepared all the project files for the first commit. The commit itself is waiting for the name and email the user wants on it.

## 7. First commit (2026-12-12)

**Prompt:**

> brf2598@nyu.edu

**What we achieved:** Set this email for the project's Git commits, with `brf2598` as the name, and saved the first version of the site on the `main` branch. Nothing has been uploaded to GitHub yet.

## 8. Correct the contact email (2026-12-12)

**Prompt:**

> brf2598@nyu.edu

**What we achieved:** Confirmed the correct email and fixed the typo in the footer (`bf2598` is now `brf2598`) on all three pages, in both the visible text and the email link. The change is on the `fix/footer-email` branch.

## 9. Merge the email fix (2026-12-12)

**Prompt:**

> Yes, merge it

**What we achieved:** Committed the footer email fix and merged `fix/footer-email` into `main`, so `main` now has the correct address. Nothing has been uploaded to GitHub yet.

## 10. Connect GitHub (2026-12-12)

**Prompt:**

> https://github.com/bf2598/limitless-calculus.git

**What we achieved:** Connected the project to its public GitHub repository, ready to upload the `main` branch there.

## 11. Wrap up (2026-12-12)

**Prompt:**

> were done

**What we achieved:** Wrote `README.md` with a Getting Started section, a full feature list and a project summary. Checked GitHub and found that nothing had been uploaded yet: GitHub Desktop had created a separate, empty repository in a `Limitless Calculus` folder inside the project. That folder was left out of the project's saved files.

## 12. Upload to GitHub (2026-12-12)

**Prompt:**

> finished github

**What we achieved:** Confirmed the site is on GitHub at https://github.com/bf2598/limitless-calculus, with the `main` branch matching the local copy. The empty `Limitless Calculus` folder is gone, and the user removed `.gitignore` in a commit of their own.

## 13. Site goes live (2026-12-14)

**Prompt:**

> i just finished github

**What we achieved:** Confirmed the site is live on GitHub Pages at https://bf2598.github.io/limitless-calculus/ and tested it in a browser: the area slider, step-by-step examples, show/hide answers and footer email all work. Found a `limitless-calculus-final` folder inside the project. It's an extra copy downloaded from GitHub, identical to the project files, so it was left out of the project's saved files.

## 14. Cleanup left to the user (2026-12-14)

**Prompt:**

> ill do it myself

**What we achieved:** The user chose to remove the extra `limitless-calculus-final` folder themselves. No files were changed apart from this log.

## 15. Cleanup confirmed (2026-12-14)

**Prompt:**

> done

**What we achieved:** Confirmed the extra `limitless-calculus-final` folder is gone. The prompt log updates since the site went live are saved locally and waiting to be pushed to GitHub.

## 16. Project complete (2026-12-14)

**Prompt:**

> WE'RE DONE DONE now

**What we achieved:** Finished the project. Updated `README.md` with the live site link and GitHub Pages hosting details, alongside its Getting Started section, full feature list and project summary. All work is saved; the latest README and log updates are waiting to be pushed to GitHub.
