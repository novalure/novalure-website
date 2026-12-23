const film = document.querySelector("video");
const button = document.querySelector("button");
const label = button.querySelector("span");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
function sync() {
  const running = !film.paused && !film.ended;
  button.hidden = !!film.error || (running && !film.muted && film.volume > 0);
  button.classList.toggle("sound", running);
  label.textContent = film.ended ? "Play again" : running ? "Sound on" : "Play with sound";
}
for (const name of ["playing","pause","ended","volumechange","error"]) film.addEventListener(name, sync);
button.addEventListener("click", () => {
  film.muted = false;
  if (!film.volume) film.volume = 1;
  if (film.paused || film.ended) film.play().catch(sync);
  sync();
});
sync();
if (!calm) {
  film.muted = true;
  film.play().catch(sync);
  const sky = document.getElementById("sky");
  for (let i=0; i<65; i++) {
    const flake = document.createElement("i");
    const size = 1 + Math.random()*3;
    flake.style.cssText = "width:"+size+"px;height:"+size+"px;left:"+Math.random()*106+"%;opacity:"+(0.16+Math.random()*0.5)+";animation-duration:"+(30-size*4)+"s;animation-delay:-"+Math.random()*30+"s";
    sky.appendChild(flake);
  }
}
