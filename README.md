# X 링크 클리너 (x-link-cleaner)

[한국어](#한국어) | [日本語](#日本語)

X(트위터)에서 링크를 복사할 때 `?` 뒤에 붙는 추적 값을 자동으로 지워 주는 크롬 확장 프로그램입니다.

```
https://x.com/user/status/2130314507486687642?a=x8VKgINPAUZrpREjc88&s=20
→ https://x.com/user/status/2130314507486687642
```

---

## 한국어

### 기능
- **공유 → 링크 복사** 버튼으로 복사한 링크 정리
- 주소나 글을 드래그해서 `Ctrl+C` 한 경우도 정리
- `?s=20`, `?t=…`, `?a=…` 등 `?` 뒤 값 전부 제거
- x.com / twitter.com 링크만 건드리고, 다른 사이트 링크는 그대로
- 툴바 아이콘에서 켜기/끄기
- 외부 서버 통신 없음 (권한: `storage` 만 사용)

### 설치
1. [Releases](../../releases/latest)에서 `x-link-cleaner-vX.X.X.zip` 다운로드 후 압축 해제
2. 크롬 주소창에 `chrome://extensions` 입력
3. 오른쪽 위 **개발자 모드** 켜기
4. **압축해제된 확장 프로그램을 로드합니다** → 압축 푼 폴더 선택
5. 열려 있던 X 탭은 새로고침

엣지·웨일 등 크로미움 브라우저에서도 같은 방법으로 설치할 수 있습니다.

### 직접 빌드
```bash
bash scripts/build.sh   # → dist/x-link-cleaner-v<버전>.zip
```
`v1.0.0` 같은 태그를 푸시하거나 GitHub에서 Release를 발행하면, GitHub Actions가 자동으로 빌드해서 Release에 zip을 첨부합니다.

---

## 日本語

X(Twitter)でリンクをコピーする時、`?`以降のトラッキング値を自動で削除するChrome拡張機能です。

### 機能
- **共有 → リンクをコピー** でコピーしたリンクを整理
- ドラッグして`Ctrl+C`した場合も整理
- `?s=20`、`?t=…`、`?a=…` など`?`以降を全て削除
- x.com / twitter.com のリンクのみ対象、他サイトのリンクはそのまま
- ツールバーアイコンでオン/オフ
- 外部通信なし（権限は`storage`のみ）

### インストール
1. [Releases](../../releases/latest)から`x-link-cleaner-vX.X.X.zip`をダウンロードして解凍
2. `chrome://extensions` を開く
3. 右上の **デベロッパーモード** をオン
4. **パッケージ化されていない拡張機能を読み込む** → 解凍したフォルダを選択
5. 開いているXのタブを再読み込み

---

## License
[MIT](LICENSE)
