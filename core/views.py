"""
Views for the IQworks marketing site.

Both pages are self-contained HTML templates (inline styles, scripts, and the
portfolio data). They render with no context — the object page reads its ?id=
query parameter on the client. If you later move the portfolio data into a
database, this is where you'd pass it into the templates.
"""

from django.conf import settings
from django.core.mail import send_mail
from django.http import JsonResponse
from django.shortcuts import render

from .models import PortfolioItem, PortfolioSection


def index(request):
    """Home page with the full portfolio grid."""
    contact_form_success = False
    contact_form_error = None

    if request.method == "POST":
        audience = request.POST.get("audience", "Владелец").strip()
        name = request.POST.get("name", "").strip()
        phone = request.POST.get("phone", "").strip()
        object_type = request.POST.get("object_type", "Не указан").strip()
        comment = request.POST.get("comment", "").strip()

        if not name or not phone:
            contact_form_error = "Пожалуйста, заполните имя и телефон."
        else:
            subject = "Новая заявка IQworks"
            message = (
                f"Новая заявка с сайта IQworks\n\n"
                f"Я — {audience}\n"
                f"Имя: {name}\n"
                f"Телефон: {phone}\n"
                f"Тип объекта: {object_type}\n"
                f"Комментарий: {comment or 'нет'}\n"
            )
            try:
                send_mail(
                    subject,
                    message,
                    settings.DEFAULT_FROM_EMAIL,
                    ["info@iqworks.ru"],
                )
                contact_form_success = True
            except Exception:
                contact_form_error = "Не удалось отправить заявку. Попробуйте ещё раз."

        if request.headers.get("x-requested-with") == "XMLHttpRequest":
            if contact_form_success:
                return JsonResponse({"status": "ok"})
            return JsonResponse({"status": "error", "message": contact_form_error}, status=400)

    section = PortfolioSection.objects.first()
    if not section:
        section = PortfolioSection(
            title="Объекты, где живёт инженерия IQworks",
            description="От квартир до загородных резиденций. Перетащите свои фотографии в любую карточку — они сохранятся в макете.",
        )
    portfolio_items = PortfolioItem.objects.all()
    return render(request, "index.html", {
        "portfolio_section": section,
        "portfolio_items": portfolio_items,
        "contact_form_success": contact_form_success,
        "contact_form_error": contact_form_error,
    })


def object_page(request):
    """Object detail page. The specific object is selected client-side from
    the `?id=` query parameter against the IQ_OBJECTS data inside the page."""
    return render(request, "object.html")
