# IQworks — сайт на Django

Маркетинговый сайт IQworks (умные дома на KNX), упакованный как проект Django,
готовый к развёртыванию. Сайт без базы данных: две страницы и папка с
изображениями.

```
iqworks_django/
├── manage.py
├── requirements.txt
├── .env.example          # шаблон переменных окружения для продакшена
├── .gitignore
├── iqworks/              # конфигурация проекта
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── core/                 # приложение со страницами
│   ├── apps.py
│   └── views.py
├── templates/            # сами страницы (HTML)
│   ├── index.html        # главная + портфолио
│   └── object.html       # страница объекта (?id=...)
├── assets/               # картинки, логотипы, фавиконы → отдаются на /assets/
│   ├── objects/          # фотографии объектов
│   └── ...
└── _source_site/         # справочные исходники (в работе сайта НЕ участвуют)
```

## Маршруты

| URL            | Что отдаёт                                            |
| -------------- | ----------------------------------------------------- |
| `/`            | Главная страница (`templates/index.html`)             |
| `/object.html` | Страница объекта; конкретный объект выбирается на     |
|                | стороне браузера по параметру `?id=...`               |
| `/assets/...`  | Изображения и логотипы                                |

Ссылки в портфолио имеют вид `object.html?id=serebryany-park` и работают
без изменений.

## Запуск локально

Требуется Python 3.10+.

```bash
cd iqworks_django

# 1. виртуальное окружение
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# 2. зависимости
pip install -r requirements.txt

# 3. запуск
python manage.py runserver
```

Откройте http://127.0.0.1:8000/ — сайт работает с настройками по умолчанию
(DEBUG=True), отдельная настройка не нужна.

## Развёртывание в продакшене

1. **Переменные окружения.** Скопируйте `.env.example` в `.env` и заполните:
   - `DJANGO_SECRET_KEY` — длинная случайная строка
     (`python -c "import secrets; print(secrets.token_urlsafe(50))"`)
   - `DJANGO_DEBUG=0`
   - `DJANGO_ALLOWED_HOSTS` — ваши домены, через запятую
   - `DJANGO_CSRF_TRUSTED_ORIGINS` — полные адреса со схемой `https://`

   Экспортируйте их в окружение процесса (через systemd, Docker, панель
   хостинга и т. п.). Django читает их напрямую из окружения.

2. **Соберите статику** (картинки готовятся к раздаче через WhiteNoise):

   ```bash
   python manage.py collectstatic --noinput
   ```

3. **Запустите через Gunicorn** (за Nginx/Caddy, который терминирует HTTPS):

   ```bash
   gunicorn iqworks.wsgi:application --bind 0.0.0.0:8000 --workers 3
   ```

WhiteNoise отдаёт файлы из `assets/` сам, поэтому отдельная настройка раздачи
статики в Nginx не обязательна.

## Как добавить новый объект портфолио

Данные объектов хранятся прямо внутри `templates/object.html` — в объекте
`window.IQ_OBJECTS` (ищите `window.IQ_OBJECTS = {`). Каждый объект выглядит так:

```js
"moy-novyy-obekt": {
  cat: "apartment", tag: "Квартира",
  title: "Название объекта",
  loc: "Город, адрес",
  year: "2025",
  short: "Краткое описание для шапки.",
  body: ["Абзац 1.", "Абзац 2."],
  specs: [["Площадь","120 м²"], ["Климат-зон","4"]],
  gallery: [
    {cap:"Подпись к фото", src:"assets/objects/моё-фото.jpg"}
  ]
}
```

Затем добавьте карточку-ссылку в портфолио на главной (`templates/index.html`,
блок `<div class="pf-grid ...">`), указав тот же `id`:

```html
<a class="pf-item" data-cat="apartment" href="object.html?id=moy-novyy-obekt">
  <span class="pf-tag">Квартира</span>
  <img src="assets/objects/моё-превью.jpg" alt="..." loading="lazy"
       style="width:100%;height:100%;object-fit:cover;" />
  <div class="meta"><div class="t">Название</div><div class="s">Подзаголовок</div></div>
</a>
```

Положите фотографии в `assets/objects/`.

> Папка `_source_site/` содержит ранние исходники (`objects-data.js` и др.) и в
> работе сайта не используется — её можно удалить.
