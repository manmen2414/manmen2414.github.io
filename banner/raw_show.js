(() => {
  /**@type {string} */
  let base = "https://mameeenn.com",
    CONFIG = window.MAMEEENN_BANNER ?? "",
    [sizeData, typeData] = CONFIG.split("/"),
    [widthStr, heightStr] = sizeData.split("x"),
    [width, height] = [320, NaN];

  if (widthStr) width = parseInt(widthStr);
  if (isNaN(width)) width = 320;
  if (heightStr) height = parseInt(heightStr);
  if (isNaN(height)) height = (width / 32) * 9;

  document.currentScript.insertAdjacentHTML(
    "afterend",
    `<a href="${base}" target="_blank"><img src="${base}/banner/banner_${typeData == "n" || typeData == "s" ? typeData : Math.random() < 0.0724 / 2 ? "s" : "n"}.webp" width="${width}" height="${height}" alt="まめーんの置き場"></a>`,
  );
})();
