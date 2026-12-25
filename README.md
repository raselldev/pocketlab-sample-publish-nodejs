# pocketlab-sample-publish-nodejs

Hello world for PocketLab, deployed from GitHub. A static page plus one JavaScript function.

Node.js is used for local development and the build. On the device the function runs in
JavaScriptCore, not Node, so use web APIs (`fetch`, `Request`, `Response`) in `src/`
rather than Node modules such as `fs` or `http`, or frameworks such as Express.

## Develop

    npm install
    npm start        # http://localhost:3000
    npm test
    npm run build    # writes dist/

## Deploy

1. Push to `main`. GitHub Actions builds a release containing `pocket.zip`.
2. In PocketLab, open Projects > Deploy from GitHub, enter this repository as `owner/name` and tap Deploy.
3. Open `http://<device-ip>:8080/<project>/`.
