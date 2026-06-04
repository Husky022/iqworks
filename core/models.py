from django.db import models


class PortfolioSection(models.Model):
    title = models.CharField(
        "Заголовок секции",
        max_length=200,
        default="Объекты, где живёт инженерия IQworks",
    )
    description = models.TextField(
        "Текст секции",
        default="От квартир до загородных резиденций. Перетащите свои фотографии в любую карточку — они сохранятся в макете.",
    )

    class Meta:
        verbose_name = "Портфолио: секция"
        verbose_name_plural = "Портфолио: секции"

    def __str__(self):
        return "Секция портфолио"


class PortfolioItem(models.Model):
    CATEGORY_APARTMENT = "apartment"
    CATEGORY_HOUSE = "house"
    CATEGORY_PUBLIC = "public"

    CATEGORY_CHOICES = [
        (CATEGORY_APARTMENT, "Квартира"),
        (CATEGORY_HOUSE, "Дом"),
        (CATEGORY_PUBLIC, "Общественное"),
    ]

    title = models.CharField("Название объекта", max_length=200)
    subtitle = models.CharField("Краткое описание", max_length=220, blank=True)
    slug = models.SlugField("ID в ссылке", unique=True, help_text="Используется как ?id=<slug> в ссылке объекта")
    category = models.CharField(
        "Категория",
        max_length=20,
        choices=CATEGORY_CHOICES,
        default=CATEGORY_APARTMENT,
    )
    thumbnail = models.ImageField(
        "Миниатюра",
        upload_to="portfolio_thumbs/",
        blank=True,
        null=True,
    )
    order = models.PositiveIntegerField("Порядок отображения", default=0)

    class Meta:
        ordering = ["order", "title"]
        verbose_name = "Объект портфолио"
        verbose_name_plural = "Объекты портфолио"

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        return f"object.html?id={self.slug}"
