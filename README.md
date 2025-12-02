# Curofy SSR deployment process

## Express server setup:

<p align="center">
  <a href="https://twitter.com/curofy" target="_blank" rel="noopener">
    <img src="https://img.shields.io/twitter/url/http/shields.io.svg" alt="Curofy in Twitter">
  </a>
  <img src="https://forthebadge.com/images/badges/built-by-developers.svg" height="20">
  <a href="https://gitHub.com/curofy/curofy-discussions-react-app/graphs/commit-activity">
    <img src="https://img.shields.io/badge/Maintained%3F-yes-green.svg">
  </a>
</p>

### Requirements -

- Ubuntu 18.04 with a domain name
- Git linked to [bitbucket repo for frontend](https://bitbucket.org/rgp-cross/curofy-discussions-react-app/src/master/)
- Proxy pass 80 to 3000 using Nginx
- Enable letsencrypt to conver this server to HTTPs.
- Run `npm install` and then `npm run build:<environment>` as specified in package.json file.

Sample nginx file using in staging environmet:

    server {
     listen 80;
     server_name ssr-dev.curofy.com; // domain name here
     gzip on;
     gzip_static on;
     gzip_types text/plain text/css application/json application/x-javascript text/xml application/xml application/xml+rss application/javascript text/javascript;

     location / {
       proxy_set_header X-Forwarded-For $remote_addr;
       proxy_set_header HOST $http_host;
       proxy_pass http://127.0.0.1:3000;
     }

    // automatically added while licensing
        listen 443 ssl; # managed by Certbot
        ssl_certificate /etc/letsencrypt/live/ssr-dev.curofy.com/fullchain.pem; # managed by Certbot
        ssl_certificate_key /etc/letsencrypt/live/ssr-dev.curofy.com/privkey.pem; # managed by Certbot
        include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
        ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

    }

## Backend setup:

- [ ] Add `SSR_FRONTEND_URL` in curofy/config.py. Set it to domain server name used in Express server.
- [ ] Add a key `web_deployment` = `normal` in ConfigValues from admin panel
- [ ] Change this key web_deployment to `ssr` when express server is setup.
