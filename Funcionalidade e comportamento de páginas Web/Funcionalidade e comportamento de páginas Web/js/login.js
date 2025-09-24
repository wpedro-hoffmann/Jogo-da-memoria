$(document).ready(function () {
  const bgMusic = $("#bg-music")[0];
  let muted = false;

  $("#start-btn").on("click", function () {
    window.location.href = "jogo.html";
  });

  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark light");
  });

  $("#mute-toggle").on("click", function () {
    muted = !muted;
    if (muted) {
      bgMusic.pause();
      $(this).text("🔇 Música");
    } else {
      bgMusic.play();
      $(this).text("🔊 Música");
    }
  });
});
