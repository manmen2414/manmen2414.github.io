# manmen2414.github.io

私の自己紹介といくつかのツールを提供する私の遊び場。  
Base64変換、JSONフォーマット、進数変換などのちょっとしたツールを広告を含まないページで使用可能です。  

## バナーの使用について
[banner/README.md](https://github.com/manmen2414/manmen2414.github.io/blob/main/banner/README.md)を参照してください。

## Light / Dark
ライトモードとダークモードに対応しています。  
右上のメニューから切り替えが可能です。  

## English / 日本語
右上のメニューから、日本語と英語を切り替えることができます。  
翻訳している状態は基本ページをまたいでも維持されます。  

## URLパラメータ
+ `ja`: 日本語
+ `en`: 英語
+ `dev`: デバッグモード Debug mode
+ `ignore-korockle-connect`: コロックルの接続を無視してUIを表示
  + /tools/korockle.html, /tools/korohub/korohub.html で動作 
+ `oldMDPP`: "コロックルMDPプレイヤー"にて以前のシステムを使用する
  + 普通は有効化する必要はない。
  + /tools/korockle.html で動作  

## Warning / 注意
このプロジェクトはGit Submoduleを用いています。  
初期化時には`git submodule update --init --recursive`を実行してください。  

## Memo for me / メモ
定期的に`git submodule update --remote --merge`でMameKorockleLibをアップデートする。