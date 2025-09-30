import { rescale } from "../r628/src/interpolation";

console.log("BADMONITION TYPESCRIPT LOADED!!! hot reloading yayyy!");

// const titlecard = document.getElementById("title-card")!;

// titlecard.style.backgroundImage = `url("https://scp-sandbox-3.wdfiles.com/local--files/collab%3Abadmonition/badmonition1.webp"), url("https://scp-sandbox-3.wdfiles.com/local--files/collab%3Abadmonition/badmonition2.webp")`;

// function loop() {
//   const t = (document.timeline.currentTime as number) - start;
//   if (t > 3000 && t < 6000) {
//     const factor = rescale(t, 3000, 6000, 0.3, 0);

//     titlecard.style.filter = `brightness(${
//       Math.random() * factor + (1 - factor / 2)
//     }`;
//     titlecard.style.backgroundImage = `url("https://scp-sandbox-3.wdfiles.com/local--files/collab%3Abadmonition/badmonition2.webp")`;
//   }
//   requestAnimationFrame(loop);
// }

// let start: number = document.timeline.currentTime as number;
// loop();

const titleCardVideo = document.getElementById(
  "title-card-video"
)! as HTMLVideoElement;
titleCardVideo.addEventListener("canplay", () => {
  titleCardVideo.style.opacity = "1";
  setTimeout(() => {
    titleCardVideo.play();
  }, 500);
});

const titleCardAfter = document.getElementById("title-card-after")!;

titleCardVideo.addEventListener("ended", () => {
  console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
  titleCardVideo.pause();
  titleCardAfter.style.zIndex = "4";
});

console.log("please work");
document.body.style.backgroundColor = "#000000";

const titleCardPreview = document.getElementById("title-card-preview")!;
titleCardPreview.addEventListener("load", () => {});
