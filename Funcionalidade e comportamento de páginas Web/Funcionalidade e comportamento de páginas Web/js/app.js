$(document).ready(function () {
  const $board = $("#game-board");
  const $scoreDisplay = $("#score");
  const $levelDisplay = $("#level");
  const $timerDisplay = $("#timer");
  const $restartBtn = $("#restart");
  const $themeBtn = $("#theme-toggle");
  const $muteBtn = $("#mute-toggle");
  const $messageBox = $("#message");

  const bgMusic = $("#bg-music")[0];
  const flipSound = $("#flip-sound")[0];
  const matchSound = $("#match-sound")[0];
  const failSound = $("#fail-sound")[0];
  const winLevelSound = $("#win-level-sound")[0];
  const gameOverSound = $("#gameover-sound")[0];

  let cards = ["🍎","🍌","🍇","🍒","🍍","🥝","🍉","🍓","🥥","🍑","🍋","🥭","🍈","🍐","🍊"];
  let gameGrid = [];
  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let score = 0;
  let level = 1;
  let timer;
  let timeLeft = 60;
  let matches = 0;
  let muted = false;

  function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  function createBoard() {
    $board.empty().hide();
    matches = 0;
    let numPairs = level + 3;
    gameGrid = shuffle([...cards.slice(0, numPairs), ...cards.slice(0, numPairs)]);

    let cols = Math.ceil(Math.sqrt(gameGrid.length));
    $board.css("grid-template-columns", `repeat(${cols}, 90px)`);

    gameGrid.forEach(icon => {
      const $card = $("<div>").addClass("card");
      const $cardInner = $("<div>").addClass("card-inner");
      const $cardFront = $("<div>").addClass("card-front").text(icon);
      const $cardBack = $("<div>").addClass("card-back").text("❓");

      $cardInner.append($cardFront, $cardBack);
      $card.append($cardInner);

      $card.on("click", flipCard);
      $board.append($card);
    });

    $board.fadeIn(800);
    startTimer();
  }

  function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    $(this).addClass("flipped");
    playSound(flipSound);

    if (!firstCard) {
      firstCard = this;
      return;
    }

    secondCard = this;
    checkMatch();
  }

  function checkMatch() {
    let isMatch = $(firstCard).find(".card-front").text() ===
                  $(secondCard).find(".card-front").text();

    if (isMatch) {
      disableCards();
      score += 10;
      matches++;
      $scoreDisplay.text("Pontuação: " + score);
      playSound(matchSound);

      if (matches === gameGrid.length / 2) {
        clearInterval(timer);
        playSound(winLevelSound);
        showMessage("🎉 Parabéns! Avançando para a próxima fase...", true);
        setTimeout(nextLevel, 2000);
      }
    } else {
      playSound(failSound);
      unflipCards();
    }
  }

  function playSound(sound) {
    if (!muted && sound) {
      sound.currentTime = 0;
      sound.play();
    }
  }

  function disableCards() {
    $(firstCard).off("click");
    $(secondCard).off("click");
    resetBoard();
  }

  function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
      $(firstCard).removeClass("flipped");
      $(secondCard).removeClass("flipped");
      resetBoard();
    }, 1000);
  }

  function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
  }

  function startTimer() {
    clearInterval(timer);
    timeLeft = 60;
    $timerDisplay.text(`⏳ Tempo: ${timeLeft}s`);
    timer = setInterval(() => {
      timeLeft--;
      $timerDisplay.text(`⏳ Tempo: ${timeLeft}s`);
      if (timeLeft <= 0) {
        clearInterval(timer);
        gameOver();
      }
    }, 1000);
  }

  function gameOver() {
    playSound(gameOverSound);
    showMessage("❌ Game Over!", false);
    setTimeout(() => {
      restartGame();
    }, 2000);
  }

  function showMessage(text, success) {
    $messageBox.stop(true, true).hide();
    $messageBox
      .text(text)
      .css("background", success ? "rgba(0, 128, 0, 0.9)" : "rgba(200, 0, 0, 0.9)")
      .fadeIn(400)
      .delay(1200)
      .fadeOut(600);
  }

  function nextLevel() {
    level++;
    $levelDisplay.text("Fase: " + level);
    createBoard();
  }

  function restartGame() {
    score = 0;
    level = 1;
    $scoreDisplay.text("Pontuação: 0");
    $levelDisplay.text("Fase: 1");
    createBoard();
  }

  $restartBtn.on("click", restartGame);

  $themeBtn.on("click", () => {
    $("body").toggleClass("dark light");
  });

  $muteBtn.on("click", () => {
    muted = !muted;
    if (muted) {
      bgMusic.pause();
      $muteBtn.text("🔇 Música");
    } else {
      bgMusic.play();
      $muteBtn.text("🔊 Música");
    }
  });
  
  // Botão sair do jogo
  $("#exit-btn").on("click", function () {
    if (confirm("Tem certeza que deseja sair do jogo?")) {
      window.location.href = "index.html";
    }
  });

  createBoard();
});
