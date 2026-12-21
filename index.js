PageLoadEventTarget.addEventListener("themeload", () => {
  $("#banner-mameeenn").html(
    window.GenMameeennHTML(0, 0, theme == "l" ? "ns" : "ds"),
  );
});
