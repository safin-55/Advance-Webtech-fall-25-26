# AIUB Course Registration

## Run in VS Code

1. Extract the ZIP. Choose **File → Open Folder…** and open the extracted folder containing `package.json` and `src`.
2. Choose **Terminal → New Terminal**. With Node.js 20.9 or newer installed, run the following commands.

   ```sh
   npm ci
   npm run dev
   ```

3. Open the local URL printed in the terminal. It takes you to the registration home page. Keep the terminal open. On subsequent runs, use `npm run dev`.

## Project layout

All paths below are relative to the folder you opened.

| Path | Purpose |
| --- | --- |
| `src/app/registration/` | Four lab pages, the shared layout, the 404 page, the course data and the feature stylesheet |
| `src/app/registration/register/page.tsx` | Take and Drop, the four validation checks and the live registration state |
| `src/components/` | Shared course table and registered list |
| `src/components/ui/seat-status.tsx` | Enrolled count and seat availability |
| `src/lib/course-url.ts` | Formats course codes for links and URL matching |
| `src/app/globals.css` | Base page and box styles |
| `public/` | The local registration icon |
| `package-lock.json` | Pinned dependency versions |

## Hand in the lab

The ZIP also includes a self-contained copy of the feature in `Final/Lab Task 1/code/registration`. It includes the shared components, URL helper and styles with portable relative imports. Capture the screenshots below in your own run and save them in `Final/Lab Task 1/screenshots`. Copy `Final/Lab Task 1` into your AWT GitHub repository and push it before your lab deadline.

## Take the required screenshots

Start from a fresh tab. During steps 5–13, stay on the Register page in the same tab. A reload starts a new registration. On Register screenshots, keep the latest message and the registered panel visible. The first four screenshots show the requested page, and the last screenshot shows VS Code.

| Step | Action | What to check | Save as |
| --- | --- | --- | --- |
| 1 | Open `/registration`. | Name, ID, completed courses, navigation and all four rules. | `ss01_home.png` |
| 2 | Click **Courses**. | All 11 courses. CSC 1205 and CSC 4182 show FULL. | `ss02_courses.png` |
| 3 | Click **CSC 2211**. | URL ends in `/courses/CSC-2211`. Algorithms shows “Not eligible: missing CSC 2106”. | `ss03_detail.png` |
| 4 | Type `/registration/courses/XYZ-9999` after the host and port in the address bar. | Course not found, 404. | `ss04_notfound.png` |
| 5 | Click **Register**. | Eleven Take buttons, empty registered list, 0 / 17 credits. | `ss05_register.png` |
| 6 | Take **CSC 2106**. | Success, 39/40 seats, 3 / 17 credits. | `ss06_success.png` |
| 7 | Take **CSC 2106** again. | “You have already taken CSC 2106.” Still 3 / 17. | `ss07_duplicate.png` |
| 8 | Take **CSC 2211**. | Prerequisite CSC 2106 has not been completed. | `ss08_prereq.png` |
| 9 | Take **CSC 1205**. | “CSC 1205 is FULL (40/40).” | `ss09_full.png` |
| 10 | Take **CSC 2209**. | Enrolled changes from 39 to 40, status becomes FULL, total 6 / 17. | — |
| 11 | Take **MAT 2101**, **ENG 2101**, **PHY 1101**, then **BAE 2101**. | Totals rise to 9, 12, 15 and 17. | — |
| 12 | Take **CSC 2107**. | Credit-limit error, still 17 / 17. | `ss10_credit.png` |
| 13 | Drop **PHY 1101**, then take **CSC 2107**. | Physics returns to 12/40. Data Structure Lab reaches 26/40. Final total is 15 / 17. | `ss11_drop_final.png` |
| Code | Open `register/page.tsx` in VS Code. Scroll to `takeCourse`. | The four numbered checks are visible together. | `ss12_code.png` |

