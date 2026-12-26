# D M Dhamith Gunawardhana

My personal portfolio as a Data Science student at NIBM, Sri Lanka, looking for a Data Engineering internship.

[GitHub](https://github.com/dhamith99) · [LinkedIn](https://www.linkedin.com/in/d-m-dhamith-gunawardhana-252959241/) · [Email](mailto:mdhamith@gmail.com)

## Project guide

| Area | Selected work |
| --- | --- |
| Data Engineering | NYC taxi pipeline, registration automation, climate tweet processing |
| Machine Learning and AI | Serendib Bank hybrid search, Find My Friend, handwritten digits |
| Analytics and BI | RetailNova warehouse and dashboards |

Each case study links to public code or contributions. The taxi replay uses recorded lab results from synthetic inputs. The registration screenshot contains synthetic examples. RetailNova is a fictional case study. The hero animation illustrates three pipeline stages and uses no live data.

## Publish with GitHub Pages

1. In **Settings → General**, make sure this repository is named `dhamith99.github.io` for the account homepage. If its current name is `github.io`, rename it before publishing.
2. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/ (root)**. Save and wait for the Pages deployment to finish.
4. Open [the portfolio](https://dhamith99.github.io/) and verify the project filters and links.

All assets use relative paths. No build command, environment variables, third-party services or paid plan are required.

## Run locally

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8000/).

## Maintain the site

- Edit `index.html` for the biography, contact links and project cards. Each article includes its own case study and repository link. Set its data-type to `de`, `ml` or `bi`.
- Edit `style.css` for colours, type and breakpoints. Local fonts are Manrope and Inter, distributed under the SIL Open Font License. See [Manrope](assets/manrope-license.txt) and [Inter](assets/inter-license.txt).
- `site.js` handles navigation, project filters, the case study dialog and the recorded taxi example. The case studies expand inline if JavaScript is unavailable.
- `flow.js` draws the hero diagram. It respects reduced motion, includes a pause button and stops animating while off screen.
- Public dashboard images come from [Registration Pipeline](https://github.com/dhamith99/registration-pipeline) and [RetailNova](https://github.com/dhamith99/retailnova-bi-dashboard). Review replacement screenshots for sensitive data before committing.

## Checks after changes

Check narrow and wide layouts, keyboard focus, Escape in dialogs, reduced motion, category filters and all outbound links. Keep the site free of secrets, private records and unapproved project details.
