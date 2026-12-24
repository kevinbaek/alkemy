# Alkemy

Draw chemical structures in your browser. Free, no account, no install.

**[Open Alkemy](https://kevinbaek.github.io/alkemy/)** &nbsp;|&nbsp; [Go straight to the editor](https://kevinbaek.github.io/alkemy/editor/)

![The Alkemy editor with penicillin G open](assets/img/editor-en.webp)

- Bonds, rings, stereochemistry, reactions, text and templates on one canvas
- Formula, molar mass, cLogP and polar surface area update as you draw
- Isotope patterns, elemental analysis and a 3D preview
- 56,236 compounds searchable by English name or InChIKey, on your own computer
- Opens and saves CDX, CDXML, MOL, SDF, RXN, RDF, CML, SMILES, SMARTS, InChI and KET. Exports SVG and PNG.
- Korean and English interface

What you draw stays in the browser. The site is static and has no server to send structures to.

## Good to know

- Work is not saved automatically. Save a KET file before you close the tab.
- Calculated values are estimates. Check them before publishing.
- Complex objects and some styling in CDX and CDXML files may change on conversion.
- Names come from a dictionary. Alkemy does not generate IUPAC names for new structures.
- The editor downloads 8.5 MB on the first visit, then opens from a saved copy, also without a connection.
- For a computer with no internet, copy over the single file [`download/Alkemy-0.3.1.html`](https://kevinbaek.github.io/alkemy/download/Alkemy-0.3.1.html).

## Link to a structure

Put a SMILES string or MOL block, URL-encoded, after `#s=`. `n` sets the document name.

```
https://kevinbaek.github.io/alkemy/editor/#s=CC(%3DO)Oc1ccccc1C(%3DO)O&n=Aspirin
```

## What is in this repository

| Path | Contents |
|---|---|
| `index.html` | Home page with the small sketcher |
| `editor/index.html` | Editor page and loader |
| `editor/core/` | Alkemy 0.3.1 build, split into compressed parts |
| `editor/sw.js` | Lets the editor open offline |
| `download/` | The same editor as one HTML file |

This repository holds the built web version. The loader puts the original 0.3.1 bundle back together and applies one correction, listed under `FIXES` in `editor/index.html`: isotope patterns now also work for molecules that have a halogen next to nitrogen or oxygen. The single-file download does not include that correction yet.

To run it locally, serve the folder over HTTP, for example with `python3 -m http.server`.

## Built with

The drawing surface and chemistry engine build on [Ketcher](https://github.com/epam/ketcher) and [Indigo](https://github.com/epam/Indigo) by EPAM Systems (Apache License 2.0). Structure checks are written in Rust. Alkemy also uses OpenChemLib, Miew, RDKit isotope data and the [chemicals](https://github.com/CalebBell/chemicals) name records. Full texts are in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

Anyone may use Alkemy for free. No license for modifying or redistributing Alkemy's own code has been chosen yet. Third-party components keep their own licenses.

ChemDraw is a trademark of its owner. Alkemy is not affiliated with ChemDraw.

---

## 한국어

Alkemy는 설치와 회원 가입 없이 브라우저에서 쓰는 무료 화학 구조식 편집기입니다.

**[Alkemy 열기](https://kevinbaek.github.io/alkemy/)** &nbsp;|&nbsp; [편집기 바로 가기](https://kevinbaek.github.io/alkemy/editor/)

- 결합, 고리, 입체화학, 반응식, 텍스트를 한 화면에서 그립니다.
- 그리는 동안 분자식, 몰 질량, cLogP, 극성 표면적이 다시 계산됩니다.
- 동위원소 분포, 원소 분석, 3D 미리보기를 제공합니다.
- CDX, CDXML, MOL, SDF, RXN, RDF, CML, SMILES, SMARTS, InChI, KET을 열고 저장하며, SVG와 PNG로 내보냅니다.
- 그린 구조는 서버로 보내지 않습니다.

작업은 자동으로 저장되지 않으니 창을 닫기 전에 KET 파일로 저장하세요. 계산값은 논문이나 보고서에 쓰기 전에 확인하세요.

문제나 제안은 [Issues](https://github.com/kevinbaek/alkemy/issues)에 남겨 주세요.
