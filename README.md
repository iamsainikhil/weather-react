<a href="https://www.star-history.com/?repos=iamsainikhil%2Fweather-react&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=iamsainikhil/weather-react&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=iamsainikhil/weather-react&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=iamsainikhil/weather-react&type=date&legend=top-left" />
 </picture>
</a>

# Table of Contents

- **[Demo](https://github.com/iamsainikhil/weather-react#-demo)**

- **[Getting Started](https://github.com/iamsainikhil/weather-react#-getting-started)**

- **[What's inside?](https://github.com/iamsainikhil/weather-react#-whats-inside)**

- **[Architecture](https://github.com/iamsainikhil/weather-react#-architecture)**

- **[Learn More](https://github.com/iamsainikhil/weather-react#learn-more)**

- **[Motivation](https://github.com/iamsainikhil/weather-react#-motivation)**

- **[Technologies](https://github.com/iamsainikhil/weather-react#-technologies)**

- **[Challenges](https://github.com/iamsainikhil/weather-react#-challenges)**

- **[Troubleshooting](https://github.com/iamsainikhil/weather-react#-troubleshooting)**

- **[Roadmap](https://github.com/iamsainikhil/weather-react#-roadmap)**

- **[Contribution](https://github.com/iamsainikhil/weather-react#-contribution)**

- **[License](https://github.com/iamsainikhil/weather-react#-license)**

- **[Contact](https://github.com/iamsainikhil/weather-react#-contact)**

- **[Acknowledgements](https://github.com/iamsainikhil/weather-react#-acknowledgements)**

# Demo

## Check it out at [iamsainikhil.com/weather-react](https://weather-react-iamsainikhil.vercel.app/)

![app](https://user-images.githubusercontent.com/21148072/192406615-d637ac39-27e2-48c3-ae34-1d4f99854f56.png)


## Dynamic Weather Backgrounds

https://user-images.githubusercontent.com/21148072/192406356-bd5f5a11-082f-4668-bd6f-689cb5e69f9f.mp4


# 🚀 Getting Started

**You need to have a OpenWeather Account, follow the instructions described **[here](https://openweathermap.org/api)** to create an account and grab an API key.**

## Basic Setup

- Clone the repository

```bash

git clone https://github.com/iamsainikhil/weather-react.git

```

- Install the packages using the command `npm install`

> Note: if `npm install` fails with an `ERESOLVE` peer conflict (some legacy dependencies declare older React peers), retry with `npm install --legacy-peer-deps`.

## **Environment File**

- Create a `.env` file in the root directory of the project (or run `vercel env pull` to generate one). Add the following properties in it:

  ```bash

  OPENWEATHER_API_KEY=<your OpenWeather API Key>

  ```

  `OPENWEATHER_API_KEY` is the only variable required to run the app locally; it is read server-side by the functions in `/api` (never exposed to the browser). The remaining `REACT_APP_*` variables (Sentry, LogRocket, Google Analytics, Windy) are optional and only enable their respective integrations.

_That's it! You can run the below available scripts to get up and running on the localhost. If you want to dive deeper into the codebase, I recommend you to check the architecture documentation to customize this application as your wish._

> _These instructions are very important to avoid the **Blank Page** issue when running the application on `http://localhost:3000`._

## Available Scripts

In the project directory, you can run:

`vercel dev`

Runs the app in the local development mode (`npm run start`) while serving serverless functions defined in the `/api` folder. Open `[http://localhost:3000](http://localhost:3000/)` to view it in the browser. The page will reload if you make edits. You will also see any lint errors in the console.

For more information, check the Vercel docs [**here**](https://vercel.com/docs/cli/dev)

`npm run start`

Runs the app in the development mode. Open `[http://localhost:3000](http://localhost:3000/)` to view it in the browser. The page will reload if you make edits. You will also see any lint errors in the console.

> Note: `npm run start` serves only the frontend — the `/api/address` and `/api/forecast` serverless functions do not exist, so weather/address fetching will fail (the error state offers sample weather data instead). Use `vercel dev` for the full app locally.

`npm test`

Launches the test runner in the interactive watch mode. See the section about

[**running tests**](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

`npm run build`

Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes. Your app is ready to be deployed!

See the section about [**deployment**](https://facebook.github.io/create-react-app/docs/deployment) for more information.

`npm run eject`

**Note**: _this is a one-way operation. Once you eject, you can’t go back!_

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (Webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However, we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## 🧐 What's inside?

A quick look at the top-level files and directories in this weather-react project.

```
├── api
	├── address.js
	├── forecast.js
	├── hello.js
├── public
├── src
	├── components
	├──	containers
	├── context
	├── fonts
	├── sass
	├── styles
	├── tests
	├── utils
	├── App.js
	├── index.js
	├── serviceWorker.js
├── tailwind.config.js
```

1.  **`api`**: This directory contain all of the code related to the back-end of the application.
    - **`<name>.js`**: This file serve as the serverless function which when deployed on Vercel will accept requests from the front-end application and return response. Functions are written as ES modules (`import`/`export default`, async handlers) — mixing in CommonJS `require` breaks them under `vercel dev` with a 500 `FUNCTION_INVOCATION_FAILED`, see [Troubleshooting](#-troubleshooting).
2.  **`public`**: This directory contain all the assets like images, icons, manifest (PWA), and favicons.
3.  **`src`**: This directory contain all of the code related to what you see on the front-end of the application. `src` is a convention for “source code”.
    - **`components`**: This directory contain several React components with each component having an own directory. The hourly forecast and the tablet/desktop 7-day strip are Embla carousels (`components/weather/HourlyCarousel.js`, `DayCarousel.js`); on mobile the 7 days remain a stacked row list.
    - **`containers`**: This directory contain several containers with each container wrapping many components defined in the above `components` directory. Each container have an own directory.
    - **`context`**: This directory contain context files with each file holding the logic related to the state shared between the containers & components. Theme/unit preferences are read and written through `utils/StoredPreference.js`, which tolerates both JSON-encoded and raw `localStorage` values (see [Troubleshooting](#-troubleshooting)).
    - **`fonts`**: This directory contain font files related to several font variations and formats.
    - **`sass`**: This directory contain the application styles written in `scss` grouped into several directories.
    - **`styles`**: This directory contain only two files `main.css` (styles used in development) and `style.css` (styles used in production).
    - **`tests`**: This directory contain test suites with each file containing several test cases testing a utility function or a component.
    - **`utils`**: This directory contain files with each file representing a utility function.
    - **`App.js`**: This is the main React component that is rendered in the DOM which contain the containers & components as well as routing.
    - **`index.js`**: This is the first file which gets run in the browser after starting the application. `App.js` component rendering takes place in this file. Note it calls `serviceWorker.unregister()` — `react-scripts` v5 no longer emits a `service-worker.js`, so registering one only 404s on every page load.
    - **`serviceWorker`**: This file contains the code related to registration/deregistration of a Service worker.
4.  **`tailwind.config.js`**: This file contains the configuration related to `tailwindcss`.

## 📖 Architecture

![Weather React Application Architecture](./Weather_React_Architecture.svg)

![Application Architecture Live](./Weather_React_Architecture_Live.png)

## **Learn More**

You can learn more in the [**Create React App documentation**](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [**React documentation**](https://reactjs.org/).

### **_Code Splitting_**

For more info, check here: [**https://facebook.github.io/create-react-app/docs/code-splitting**](https://facebook.github.io/create-react-app/docs/code-splitting)

### **_Analyzing the Bundle Size_**

For more info, check here: **[https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)**

### **_Making a Progressive Web App_**

For more info, check here: [**https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app**](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### **_Advanced Configuration_**

For more info, check here: [**https://facebook.github.io/create-react-app/docs/advanced-configuration**](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### **_Deployment_**

For more info, check here: **[https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)**

### **`npm run build` _fails to minify_**

For more info, check here: [**https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify**](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## 💡 Motivation

I started learning React in February 2020 and thought of putting knowledge into reality by developing an application. I am interested in building an application that is API resource-intensive to challenge me writing efficient code keeping performance, UX, maintainability, scalability, and optimization in mind.

There are so many weather-related applications out in the wild. So, the goal is to create a UI that is beautiful yet simple and effective for any user to use.

## 💻 Technologies

- This application is created with **[Create React App](https://create-react-app.dev/)**

- **[React](https://reactjs.org/)** _(v18)_

- **[Embla Carousel](https://www.embla-carousel.com/)** for the hourly and 7-day forecast carousels (replaced `nuka-carousel`, whose v8 rewrite dropped the `slidesToShow`/`slidesToScroll` model this UI was built on)

- Styling syntax was written in SCSS and using **[TailwindCSS](https://tailwindcss.com/)** _(v3; theme classes built dynamically like ``bg-${theme}`` are listed in the `safelist` in `tailwind.config.js` so the JIT generates them)_

- There are bunch of scripts that run when you start application to compile `scss` to `css`

## 😢 Challenges

- First, I used the OpenWeather API to fetch the weather forecast data. However, 5-day forecast data was not reliable i.e. _when a user on 14th March 2020 at 7:00 PM EST tries to fetch 5-day forecast data, will get forecast data starting 15th March 2020 at 12:00 AM UTC._ This posed a big problem of categorizing 5-day data into individual days since the data is not always consistent and is based on UTC and not based on the user timezone. Finally, I switched to Dark Sky API which is more reliable and provides a robust data model. However, there is a limit of `1000` calls/day.

- Dark Sky API needs a proxy server to send and receive a response which was easy in the development stage using a browser extension like **[this](https://chrome.google.com/webstore/detail/moesif-orign-cors-changer/digfbfaphojjndkpccljibejjbppifbc)** to enable CORS in the browser. However, I can't ask every user to install this extension in their browser to check the weather forecast. So, I overcome this issue temporarily for now using the `cors-anywhere` library which you can get more info by checking **[here](https://github.com/Rob--W/cors-anywhere)**. However, I overcome the temporary solution and built a proxy server by deploying the _Node.js_ API functions on the **Vercel**'s serverless architecture and can be accessed **[here](https://weather-react-iamsainikhil.vercel.app/api/hello)**.

- Latest challenge I encountered is that **Teleport** API is temporarily shutdown and this led to broken autocomplete city search, and photos for favorited cities. Moreover, there is a tight coupling of code logic with this API. Now, I made a well thought highly scalable solution of using **Algolia Places** Rest API for fetching address based on city query as well as fetching city name based on latitude and longitude. I am very much happy about this change since it removed a lot of bad code and improved the application load times and performance.

  _Note: The application UI/UX is not affected with this API change._

- Algolia Places shutdown it's Geocoding API on May 31st, 2022 which broke the `address` search autocomplete functionality in the app.

- Dark Sky got acquired by Apple and shut down it's API service at the end of 2021. At the same time, OpenWeather API introduced a new service `One Call API 3.0` which is similar to Dark Sky API with more forecast features like hourly forecast for 48 hours, daily forecast for 8 days, national weather alerts, etc.

- Finally, replaced both Dark Sky & Algolia Places with just OpenWeather API for both weather forecast and reverse geocoding. However, `address` search autocomplete functionality is removed from the app.

- **Modernization (Dec 2026)**: upgrading dependencies broke the app in several independent ways, fixed together:
  - The deployed carousel bundle crashed with `TypeError: t is not a function` inside nuka-carousel's tween (it received the string `easing: 'easeSinInOut'` where a function was expected), surfacing as _"Something went wrong. Reload the page!"_ for the 7-day forecast. The app now uses **Embla Carousel** (`HourlyCarousel`/`DayCarousel`) with snap paging by full view, arrows and dots.
  - Responsive layout broke at intermediate widths because the forecast breakpoints (`sm`) didn't match the card layout breakpoint (`md`), the card/page shrink-wrapped to carousel content, and dynamically-built Tailwind theme classes were missing from the generated CSS. Breakpoints are now aligned on `md`, widths are definite, and theme classes are safelisted.
  - Selecting days caused cumulative layout shift in the card (dots row appearing/disappearing, error fallback replacing the carousel). The hourly region is now height-pinned (144px viewport + reserved 22px dots row, error state at the same 166px), so the card height is constant for every selection.

## 🔧 Troubleshooting

- **Blank page with `Unexpected token 'l', "light" is not valid JSON`**: `ThemeContext` used to `JSON.parse` the `theme` value from `localStorage`. This app writes it JSON-encoded (`"light"`), but every dev server on `http://localhost:3000` shares one origin-scoped `localStorage`, and other local apps store `theme` as a raw string. Fixed by reading preferences through `utils/StoredPreference.js`, which accepts both raw and JSON forms, validates against allowed values, never throws, and rewrites the value in JSON form. On an older build, clearing the `theme` key under DevTools → Application → Local Storage also unblocks the page. The same tolerance protects the `unit` preference.

- **`500` from `/api/address` (or `/api/forecast`) under `vercel dev`**: the functions mixed CommonJS `require('axios')` with ESM `export default`. `vercel dev` loads functions as native ES modules, so `require` threw `require is not defined in ES module scope` before the handler ran (`FUNCTION_INVOCATION_FAILED`). Functions are now pure ESM with `import`. If you instead get a JSON `500` saying `OPENWEATHER_API_KEY is not configured`, set that variable in `.env` (see [Environment File](#environment-file)). Note `npm run start` alone cannot serve `/api/*` at all — use `vercel dev` locally.

- **`npm install` fails with `ERESOLVE` peer conflicts**: some legacy dependencies declare older React peers. Use `npm install --legacy-peer-deps`.

## 🏎 Roadmap

- [x] Build a proxy server using Express for Dark Sky API requests

- [ ] Convert to a TypeScript project

- [x] Unit Testing

- [ ] Add documentation for components using **Storybook**

- [ ] Publish this project as an NPM package that can be consumed elsewhere.

## 🙌 Contribution

- Open pull request with improvements.

- If you have any new idea, check the **[feature request](https://github.com/iamsainikhil/weather-react/blob/master/.github/ISSUE_TEMPLATE/feature_request.md)** template to create a request.

- If you found any issue or a bug, check the **[bug report](https://github.com/iamsainikhil/weather-react/blob/master/.github/ISSUE_TEMPLATE/bug_report.md)** template to create a report.

## 📃 License

Have a look at the **[license file](https://github.com/iamsainikhil/weather-react/blob/master/LICENSE)** for details

## 📧 Contact

Whether you’d like to discuss a project, ask me about my website or simply say “hello”, I’d love to hear from you.

Email: **[hello@iamsainikhil.com](mailto:hello@iamsainikhil.com)**

## 🙏 Acknowledgements

See the **[Acknowledgements](https://github.com/iamsainikhil/weather-react/wiki/Acknowledgements)** page on the wiki for a list of Acknowledgements for Weather React codebase.
