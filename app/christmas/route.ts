export const dynamic = "force-static";

const greeting = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>A Christmas wish from the Alps | Novalure</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#091428">
<meta name="description" content="A little Christmas film from Novalure, with our warmest wishes for 2027.">
<meta property="og:title" content="A Christmas wish from the Alps">
<meta property="og:image" content="https://www.novalure.eu/winter26/deer.jpg">
<meta property="og:description" content="A 25-second Christmas film from Novalure.">
<link rel="icon" href="/favicon.ico">
<link href="/winter26/wish.css" rel="stylesheet">
<script defer src="/winter26/watch.js"></script>
</head>
<body>
<div id="sky" aria-hidden="true"></div>
<main>
<a class="logo" href="/en" aria-label="Novalure home">novalure<span></span></a>
<div class="message">
<div class="star" aria-hidden="true">✦</div>
<h1>A Christmas wish<br><em>from the Alps</em></h1>
<p>Thank you for being part of our year.<br>Wishing you a joyful Christmas and a happy, healthy 2027.</p>
</div>
<div class="cinema">
<video aria-label="Novalure Christmas film, 25 seconds. A reindeer tangled in lights outside a snowy chalet." playsinline muted controls preload="metadata" poster="/winter26/deer.jpg" src="/winter26/film.mp4"></video>
<button type="button" hidden><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg><span>Play with sound</span></button>
</div>
<footer><a href="/winter26/film.mp4">Open film</a><a href="/en/legal/imprint">Imprint</a><a href="/en/legal/privacy">Privacy</a></footer>
</main>
</body>
</html>
`;

export function GET() {
  return new Response(greeting, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
