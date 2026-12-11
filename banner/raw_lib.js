// 注意: minifyをよく効かせるために型とかフル無視のおかしなコードを書いています。

GenMameeennHTML = (width, height, mode, lang) => {
  let base = "https://mameeenn.com",
    newWidth,
    newHeight,
    // 不正値を0に、正しい値は残す
    toPositiveOr0 = (any) => (typeof any == "number" && any > 0 ? any : 0);

  width = toPositiveOr0(width);
  height = toPositiveOr0(height);

  // newWidthの求め方
  // 1. widthがあるならwidthにする
  // 2. widthがないならheightから求める
  // 3. heightもないならheight=90として求める
  newWidth = width || ((height || 90) / 9) * 32;
  newHeight = height || ((width || 320) / 32) * 9;

  // nでないかつdでない... dsかnsなので、確率抽選とデータを表示。
  // 拡張性を持たせるために若干悠長にしている。
  if (!["n", "d"].includes(mode)) {
    if (Math.random() < 0.05) mode = "s";
    else mode = ["ds"].includes(mode) ? mode[0] : "n";
  }

  // 言語, 上に同じく
  lang = ["en"].includes(lang) ? lang : "ja";

  return `<a href="${base}?p=${lang}" target="_blank"><img src="${base}/banner/banner_${mode}.webp" width="${newWidth}" height="${newHeight}" alt="まめーんの置き場"></a>`;
};

ShowMameeenn = (...args) =>
  document.currentScript.insertAdjacentHTML(
    "afterend",
    GenMameeennHTML(...args),
  );
