# 日語橋接韓語學習 App — 底部導覽列 + 首頁框架

## Context
目前專案是全新的 Vite + React + Tailwind 模板，尚未有任何語言學習相關的畫面。使用者要做一個 mobile-first 的日韓語言學習 App，第一步只需要：
1. 一個固定在底部的四分頁導覽列元件（首頁 / 詞彙 / 句型 / 我的）
2. 一個簡單的首頁框架（上：今日待複習卡片；下：繼續學習按鈕）

設計需求：簡潔留白、主色調用靛藍色系（indigo，專業穩重，適合學習類 App）、日文內容用暖色系標籤（珊瑚/橙）、韓文內容用冷色系標籤（藍/青，需與主色可區分，故採用青綠色 teal 而非同色系 indigo），CJK 文字不小於 18px 且用中等以上字重。

因回覆超時，採用建議選項：主色調用靛藍色系；並為詞彙/句型/我的三個分頁建立簡單 placeholder 頁面，讓底部導覽可以正常切換。

## 設計系統調整（index.css + tailwind.config.ts）
在 `src/index.css` 的 `:root` 中新增／調整語意化 token（HSL 格式，與現有變數格式一致）：
- `--primary`: 調整為靛藍色系（約 h234 s64% l45%），`--primary-foreground` 為近白色
- 新增 `--accent-jp`（日文暖色標籤，珊瑚橙 約 h16 s85% l60%）與 `--accent-jp-foreground`
- 新增 `--accent-kr`（韓文冷色標籤，青藍 約 h188 s70% l42%）與 `--accent-kr-foreground`
- `--radius` 維持或微調為更圓潤（如 0.75rem）以符合柔和留白風格
- `--background` 維持淺色，`--muted` 用於次要背景（今日進度卡片底色可用 muted 或 primary/5）

在 `tailwind.config.ts` 的 `theme.extend.colors` 新增對應：
```
accentJp: { DEFAULT: 'hsl(var(--accent-jp))', foreground: 'hsl(var(--accent-jp-foreground))' },
accentKr: { DEFAULT: 'hsl(var(--accent-kr))', foreground: 'hsl(var(--accent-kr-foreground))' },
```
不使用任意色如 `text-white`、`bg-orange-500`，一律透過語意化 token。

字體大小：不修改全域字體，而是在日/韓文字元的元件上使用 `text-lg`（18px）以上並搭配 `font-medium` / `font-semibold`，避免 `font-light` / `font-thin`。

## 新增元件與頁面

### 1. `src/components/BottomNav.tsx`
- 固定於畫面底部（`fixed bottom-0 left-0 right-0`），mobile-first，含安全區域內距（`pb-[env(safe-area-inset-bottom)]` 或簡化為 `pb-2`）
- 使用 `react-router-dom` 的 `useLocation` + `Link`（或 `NavLink`）判斷 active 狀態
- 四個項目資料結構：
  ```
  { to: "/", label: "首頁", icon: Home }
  { to: "/vocabulary", label: "詞彙", icon: BookOpen }
  { to: "/grammar", label: "句型", icon: MessageSquare }
  { to: "/profile", label: "我的", icon: User }
  ```
- icon 使用 `lucide-react`：`Home`、`BookOpen`、`MessageSquare`、`User`
- active 狀態：icon + label 使用 `text-primary`；非 active 使用 `text-muted-foreground`
- 背景使用 `bg-card` + 上邊框 `border-t border-border`，加輕微陰影
- 每個 tab 為可點擊區域（至少 44px 高，符合觸控標準），icon 置中在文字上方，label 使用 `text-xs`

### 2. `src/components/layouts/AppShell.tsx`（新增，供四個分頁共用）
- 包裹 `children`，提供 `min-h-screen bg-background pb-20`（預留底部導覽高度）+ `<BottomNav />`
- 讓 Index / Vocabulary / Grammar / Profile 頁面共用同一層外殼，避免重複程式碼

### 3. 首頁改寫：`src/pages/Index.tsx`
移除現有 placeholder 內容，改為：
- 頂部：App 名稱 / 問候語（簡短 header，可含日期或使用者稱呼）
- 上半部卡片區：「今日待複習：12 個詞彙」
  - 使用 `Card` 元件，強調數字（大字級 `text-4xl font-bold text-primary`）
  - 卡片內可放一個小型 `Badge`（例如 variant 用 accentJp 展示「日文」或說明複習內容涵蓋日文詞彙），視覺上要能區分日文/韓文標籤色（示範用途，各放一個 badge：日文用 accentJp、韓文用 accentKr）
  - 留白充足：卡片內 padding 較大（`p-6`），卡片之間 `space-y-6`
- 下半部：「繼續學習」大按鈕
  - 使用 `Button`，`size="lg"`，`variant="default"`（走 primary 靛藍色），置於畫面下方、寬度 `w-full`
  - 按鈕上方可留一小段空白或次要文字（例如「上次學到：日常問候語」），維持簡潔
- 整體使用 `AppShell` 包裹，畫面 padding 採 mobile-first（`px-4 py-6`）

### 4. Placeholder 分頁（讓導覽可正常切換）
新增三個檔案，皆用 `AppShell` 包裹，內容為標題 + 一段置中提示文字（例如「詞彙頁面即將推出」），維持風格一致：
- `src/pages/Vocabulary.tsx` — 標題「詞彙」
- `src/pages/Grammar.tsx` — 標題「句型」
- `src/pages/Profile.tsx` — 標題「我的」

### 5. 路由：`src/router.tsx`
在 `routers` 陣列中新增三筆路由（於 catch-all `*` 之前）：
```
{ path: "/vocabulary", name: "vocabulary", element: <Vocabulary /> },
{ path: "/grammar", name: "grammar", element: <Grammar /> },
{ path: "/profile", name: "profile", element: <Profile /> },
```

## 重用現有元件
- `Card` / `CardHeader` / `CardContent`（`src/components/ui/card.tsx`）
- `Button`（`src/components/ui/button.tsx`）
- `Badge`（`src/components/ui/badge.tsx`，用於日/韓標籤示範，透過 `className` 套用 `bg-accentJp`/`bg-accentKr` 而非新增 variant，因僅用於少數示範場景）
- `cn` utility（`src/lib/utils.ts`）
- icons 全部使用已安裝的 `lucide-react`

## Implementation checklist
- [passed] `src/index.css`：新增 `--accent-jp` / `--accent-jp-foreground` / `--accent-kr` / `--accent-kr-foreground`，調整 `--primary` 為靛藍色系
- [passed] `tailwind.config.ts`：新增 `accentJp` / `accentKr` 顏色對應
- [passed] 新增 `src/components/BottomNav.tsx`，四個分頁項目、active 狀態高亮、觸控區塊 ≥44px
- [passed] 新增 `src/components/layouts/AppShell.tsx` 共用外殼（含 `BottomNav`、底部留白 `pb-20`）
- [passed] 改寫 `src/pages/Index.tsx`：today-review 卡片（大數字 12 + 日/韓標籤示範）+ 繼續學習按鈕，套用 `AppShell`
- [passed] 新增 `src/pages/Vocabulary.tsx`、`src/pages/Grammar.tsx`、`src/pages/Profile.tsx` placeholder 頁面
- [passed] `src/router.tsx`：註冊 `/vocabulary`、`/grammar`、`/profile` 路由
- [passed] 所有顏色使用語意化 token（`bg-primary`、`text-accentJp` 等），不使用 `text-white` / 任意色 hex class
- [passed] 日韓文字內容字級 ≥ `text-lg`（18px），字重 `font-medium` 以上

## Verification checklist
- [passed] 首頁載入：顯示「今日待複習：12 個詞彙」卡片與「繼續學習」按鈕，版面在手機寬度（375px）下無擁擠或溢出
- [passed] 點擊底部導覽「詞彙」「句型」「我的」可切換到對應 placeholder 頁面，且底部導覽持續固定顯示、當前分頁有高亮狀態
- [passed] 日文示範標籤與韓文示範標籤顏色明顯不同（暖色 vs 冷色），且與主色（靛藍）可區分
- [passed] 淺色模式下無白字白底或對比不足問題（用 `website_screenshot` 檢查首頁與各 placeholder 頁）
- [manual-required] `pnpm run build` 與 lint 通過
