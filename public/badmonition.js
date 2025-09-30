(() => {
  // src/badmonition.ts
  console.log("BADMONITION TYPESCRIPT LOADED!!! hot reloading yayyy!");
  var titleCardVideo = document.getElementById(
    "title-card-video"
  );
  titleCardVideo.addEventListener("canplay", () => {
    titleCardVideo.style.opacity = "1";
    setTimeout(() => {
      titleCardVideo.play();
    }, 500);
  });
  var titleCardAfter = document.getElementById("title-card-after");
  titleCardVideo.addEventListener("ended", () => {
    console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
    titleCardVideo.pause();
    titleCardAfter.style.zIndex = "4";
  });
  console.log("please work");
  document.body.style.backgroundColor = "#000000";
  var titleCardPreview = document.getElementById("title-card-preview");
  titleCardPreview.addEventListener("load", () => {
  });
})();
