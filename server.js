const express = require('express');
const favicon = require('express-favicon');
const path = require('path');

const port = process.env.PORT || 8080;
const app = express();
const buildDir = path.join(__dirname, 'build');

app.disable('x-powered-by');

app.use(function setSecurityHeaders(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(favicon(path.join(buildDir, 'favicon.ico')));
app.use(express.static(buildDir, {
  dotfiles: 'deny',
  index: 'index.html',
  fallthrough: true,
}));

app.get('/ping', function (req, res) {
  return res.send('pong');
});

app.get('*', function (req, res, next) {
  res.sendFile('index.html', { root: buildDir }, function (err) {
    if (err) {
      next(err);
    }
  });
});

app.listen(port);
