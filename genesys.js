// Genesys Cloud web-messaging + Predictive Engagement bootstrap.
// Loaded in the <head> of every page so the Journey plugin records a
// pageview on each page load, allowing navigation across the site to be
// tracked in Predictive Engagement.
(function (g, e, n, es, ys) {
  g['_genesysJs'] = e;
  g[e] = g[e] || function () {
    (g[e].q = g[e].q || []).push(arguments);
  };
  g[e].t = 1 * new Date();
  g[e].c = es;
  ys = document.createElement('script');
  ys.async = 1;
  ys.src = n;
  ys.charset = 'utf-8';
  document.head.appendChild(ys);
})(window, 'Genesys', 'https://apps.mypurecloud.ie/genesys-bootstrap/genesys.min.js', {
  environment: 'prod-euw1',
  deploymentId: '808c1a9f-dc4e-4808-bef3-ace5314def64'
});
