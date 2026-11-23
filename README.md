This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.<br />
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: https://facebook.github.io/create-react-app/docs/code-splitting

### Analyzing the Bundle Size

This section has moved here: https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size

### Making a Progressive Web App

This section has moved here: https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app

### Advanced Configuration

This section has moved here: https://facebook.github.io/create-react-app/docs/advanced-configuration

### Deployment

This section has moved here: https://facebook.github.io/create-react-app/docs/deployment

### `yarn build` fails to minify

This section has moved here: https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify

### SEO and static rendering

Deploy the output of `npm run build` (not `vite build` alone). Vite builds the assets, then `scripts/prerender.mjs` renders the actual React application into `dist/index.html`, generates linked JSON-LD from the same project data, and regenerates robots.txt, sitemap.xml and compressed HTML. The client hydrates this HTML. No browser or production rendering service is required. Use `npm run build -- --mode staging` for a matching `.env.staging` build.

Copy `.env.example` to `.env.production.local` and set `VITE_SITE_URL` to the final public origin. The default is the previously configured `https://ogeobubu.dev/`. Set `VITE_SITE_LASTMOD` when content changes. Sitemap entries cover real pages only; section fragments are not separate URLs. Keep the existing GitHub, LinkedIn and X URLs accurate. No education or alumni information has been assumed.

`public/og-image.png`, favicon, Apple icon and manifest icons are complete assets. To regenerate them after a branding change, run `node scripts/generate-seo-assets.mjs`. Fonts use local system stacks, avoiding network font requests and font loading shifts. Existing screenshots are WebP; the portrait has high fetch priority, while project screenshots load lazily with reserved dimensions. The production server caches hashed assets for a year and allows unversioned branding assets to refresh.

Verify the deployed homepage with Google's Rich Results Test, URL Inspection and PageSpeed Insights. Structured data describes the content; Google determines rich-result eligibility. Software projects have no invented ratings, reviews or offers. Actual Core Web Vitals require browser/field measurements after deployment. Submit `/sitemap.xml` to Search Console. If hosting supplies a CSP header, allow the generated JSON-LD SHA-256 hash (in the built HTML's CSP) there too. Changes to JSON-LD require rebuilding.
