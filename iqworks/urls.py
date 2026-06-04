"""
URL routing for the IQworks site.

    /              → home page (templates/index.html)
    /object.html   → object detail page (templates/object.html); the object is
                     chosen client-side from the ?id=... query parameter, so the
                     existing portfolio links (object.html?id=serebryany-park,
                     etc.) keep working unchanged.

Asset files under assets/ are served at /assets/ by WhiteNoise (production) and
by django.contrib.staticfiles (development).
"""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path

from core import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", views.index, name="index"),
    path("index.html", views.index, name="index_html"),
    path("object.html", views.object_page, name="object"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
