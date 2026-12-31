# LangPack

Shows the menus, explanations and notifications of SillyTavern that are still English in your language, and corrects awkward or wrong translations. An unofficial extension, for Korean, Spanish and Italian so far.

[English](#english) · [한국어](#한국어) · [Español](#español) · [Italiano](#italiano)

## English

In SillyTavern, open Extensions > Install extension and enter `https://github.com/FigCake/ST.LangPack`. Tested with SillyTavern 1.13.0, 1.19.1, 1.20.1 and 1.20.2.

- Adds the translations that SillyTavern, or an older version of it, does not have yet (`new.json`).
- Corrects some that it has (`fixes.json`). Only what you see changes. SillyTavern's files stay as they are, and its own texts come back when you turn the extension off.
- Technical terms of AI, such as Temperature or Instruct, stay in English.
- If your browser uses one of these languages and SillyTavern comes up in English, it switches to that language. A language you have chosen yourself is left alone.
- It neither reads nor sends your chats and characters.

The long help of slash commands, a few messages, and other extensions stay in English. Every language has its own folder in `i18n`. To add one, copy such a folder, translate its three files, and add its name to `LANGUAGES` in `index.js`. The name is the one used in SillyTavern's `public/locales`.

## 한국어

실리태번에서 아직 영어로 나오는 메뉴, 설명, 알림을 내 언어로 보여 주고, 어색하거나 잘못된 번역을 고치는 비공식 확장이에요. 지금은 한국어, 스페인어, 이탈리아어가 들어 있어요.

### 설치

실리태번 1.13.0, 1.19.1, 1.20.1, 1.20.2에서 확인했어요. 실리태번의 [확장] - [확장 프로그램 설치]에 `https://github.com/FigCake/ST.LangPack`을 입력하세요. 직접 설치하려면 이 폴더를 `data/default-user/extensions/`에 넣고 새로고침하세요.

### 하는 일

- 실리태번이나 그 이전 버전에 아직 없는 번역을 더해요 (`new.json`).
- 실리태번에 있는 번역 중 어색하거나 잘못된 것을 고쳐요 (`fixes.json`). 화면에 보이는 글만 바꾸고 실리태번 파일은 그대로 둬요. 확장을 끄면 원래 번역으로 돌아가요.
- Temperature, Repetition Penalty, Instruct 같은 AI 전문 용어는 영어 원문으로 보여 줘요. 설명은 내 언어로 나와요.
- 브라우저 언어가 위의 언어 중 하나인데 실리태번이 영어로 나오면 그 언어로 바꿔요. 직접 선택한 언어는 건드리지 않아요.
- 채팅과 캐릭터 내용은 읽거나 보내지 않아요.

슬래시 명령어의 긴 도움말과 일부 알림, 다른 확장의 화면은 아직 영어로 나와요.

### 언어 추가

언어마다 `i18n` 안에 폴더가 하나씩 있어요. 폴더 하나를 복사해서 안의 파일 세 개를 번역하고, `index.js`의 `LANGUAGES`에 이름을 더하면 돼요. 이름은 실리태번의 `public/locales`와 같게 쓰세요.

## Español

Muestra en tu idioma los menús, las explicaciones y los avisos de SillyTavern que siguen en inglés, y corrige traducciones raras o erróneas. Es una extensión no oficial. Abre Extensiones > Instalar extensión y escribe `https://github.com/FigCake/ST.LangPack`. Los términos técnicos de IA se quedan en inglés, y los archivos de SillyTavern no cambian.

## Italiano

Mostra nella tua lingua i menu, le spiegazioni e gli avvisi di SillyTavern ancora in inglese e corregge le traduzioni strane o sbagliate. È un'estensione non ufficiale. Apri Estensioni > Installa estensione e inserisci `https://github.com/FigCake/ST.LangPack`. I termini tecnici dell'IA restano in inglese e i file di SillyTavern non cambiano.

## License

AGPL-3.0, like SillyTavern, see `LICENSE`. The texts are translations of SillyTavern's own, and those in the `fixes.json` files are partly based on the work of SillyTavern's translators, with changes. Most of the Spanish `new.json` is their work, from SillyTavern 1.20.2, for older versions. Thanks to all of them.
