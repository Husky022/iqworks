from django.contrib import admin

from .models import PortfolioItem, PortfolioSection


@admin.register(PortfolioSection)
class PortfolioSectionAdmin(admin.ModelAdmin):
    list_display = ("title",)
    fields = ("title", "description")


@admin.register(PortfolioItem)
class PortfolioItemAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "category", "order")
    list_editable = ("order",)
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("order", "title")
