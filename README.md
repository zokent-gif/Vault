# Сейф паролей (PWA + Supabase)

Менеджер паролей в стиле Material You. Вход по почте или через Google (Supabase Auth), сейф хранится в базе Supabase в зашифрованном виде. Шифрование AES-256-GCM выполняется на устройстве, ключ получается из мастер-пароля, который никуда не отправляется.

## Настройка

### 1. Проект Supabase
1. На [supabase.com](https://supabase.com) нажмите **Start your project**, войдите через GitHub и создайте проект (имя `vault`, придумайте пароль базы, ближайший регион).
2. Слева откройте **SQL Editor → New query**, вставьте содержимое файла `supabase.sql` и нажмите **Run**.
3. Откройте **Project Settings → API Keys** (в некоторых версиях **Data API**). Скопируйте **Project URL** и ключ **anon** (или **publishable**).
4. Вставьте их в файл `supabase-config.js`.

### 2. GitHub Pages
1. Создайте репозиторий на GitHub и загрузите в него все файлы из архива в корень.
2. **Settings → Pages → Deploy from a branch → main / (root) → Save**.
3. Через пару минут приложение откроется по адресу `https://ВАШ_НИК.github.io/ИМЯ_РЕПО/`.

### 3. Адрес приложения в Supabase
**Authentication → URL Configuration**: в **Site URL** впишите адрес приложения (со слешем на конце) и добавьте его же в **Redirect URLs**.

### 4. Вход по почте
Работает сразу. Чтобы не ждать письмо с подтверждением, откройте **Authentication → Sign In / Providers → Email** и отключите **Confirm email**.

### 5. Вход через Google (по желанию)
1. В [console.cloud.google.com](https://console.cloud.google.com) создайте проект.
2. **APIs & Services → OAuth consent screen**: тип External, имя приложения, ваша почта.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID → Web application**.
4. В **Authorized redirect URIs** вставьте адрес из Supabase (**Authentication → Sign In / Providers → Google**, поле Callback URL, вида `https://xxxx.supabase.co/auth/v1/callback`). В **Authorized JavaScript origins** добавьте `https://ВАШ_НИК.github.io`.
5. Скопируйте Client ID и Client secret в настройки Google в Supabase, включите провайдер и сохраните.
6. В `supabase-config.js` измените строку на `providers: ["google", "email"]`.

### 6. Установка на телефон
Chrome на Android → меню ⋮ → **Установить приложение**.

## Важно
- Мастер-пароль восстановить нельзя. Если вы его забудете, данные расшифровать не получится.
- Мастер-пароль и пароль аккаунта (если вход по почте) это разные пароли.
- Изменения сохраняются, только когда есть сеть. Без сети сейф можно открыть и читать из кэша.
- Автоблокировка срабатывает через 5 минут бездействия.
- Бесплатный проект Supabase засыпает после недели без активности. Его можно разбудить в панели управления.

## Файлы
- `index.html`, `style.css`, `app.js`: интерфейс и логика
- `supabase-config.js`: ваши ключи Supabase
- `supabase.sql`: таблица и правила доступа (каждый видит только свой сейф)
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: установка и офлайн
