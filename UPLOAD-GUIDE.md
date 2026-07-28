# GitHub Pages upload guide

Upload the contents of this folder to the repository root while preserving the
folder structure:

```text
index.html
styles.css
script.js
.nojekyll
assets/
  pages/
    home.png
    products.png
    curriculum.png
    wer.png
```

Do not upload `abilix-partnerx-v2-standalone.html`. It embeds all images into
one file and exceeds GitHub's browser-upload limit.

After uploading:

1. Open the repository's **Settings**.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

The four PNG files retain the same high-resolution source used by the
standalone version. Splitting them into separate files does not reduce image
quality.
