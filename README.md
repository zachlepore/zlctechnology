# ZLC Technology

Static GitHub Pages site. No build, dependencies, backend or local tools required.

## Before launch

No business contact name, email, phone number or booking URL was supplied. In GitHub, open `assets/js/main.js` and click the pencil. Fill in the quoted values at the top using only approved public business details. Use a plain email address, a phone number including country code and an optional full HTTPS booking URL. Leave unused fields empty to hide them. Provide at least one way to reach ZLC before launch. Both the contact section and footer use these settings. Consultation buttons scroll to Contact. There is no form or automatic submission.

## Publish and connect the domain

1. Review and merge the website pull request. In Settings → Pages select **Deploy from a branch**, **main**, **/ (root)** and Save. Wait for the Pages deployment to succeed and check the published URL.
2. Confirm ownership of the existing domain and verify it under the owner's GitHub Pages settings. In repository Settings → Pages enter the hostname alone under **Custom domain** and save. GitHub may add a CNAME file to main. Preserve it during edits.
3. Check the existing DNS with the domain administrator against [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). A subdomain normally points to zachlepore.github.io. An apex domain uses GitHub's supported apex records. Coordinate any necessary changes with the administrator before switching live traffic. The domain name was not supplied and DNS has not been changed.
4. After GitHub verifies DNS and provisions the certificate, enable **Enforce HTTPS**. Check navigation, email, phone and booking links on a phone and desktop.

## Maintain in GitHub

Edit copy and service links in `index.html`, styling in `assets/css/styles.css` and behavior in `assets/js/main.js`. Keep section IDs and their links in sync. Upload approved artwork via Add file → Upload files in `assets/images/`. Replace the text inside both .brand anchors with an image using a relative path, alt text “ZLC Technology” and explicit dimensions. Keep the anchors and adjust sizing in CSS. Replace favicon.svg with a square brand icon if needed.

For each change use Commit changes → create a new branch, open a pull request, review the diff and merge into main. Check the Pages deployment under Actions and verify the live page. Never commit private lists, customer records or credentials.
