/* Videoaulas produzidas no estúdio (videos-creator/out/trilha) */
(window.AULAS||[]).forEach(a => {
  const nn = String(a.n).padStart(2,'0');
  a.mat.video = 'videos/aula'+nn+'.mp4';
  if (a.red) a.red.video = 'videos/red'+nn+'.mp4';
});
