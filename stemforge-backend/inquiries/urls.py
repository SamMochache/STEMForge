from django.urls import path

from .views import (
    InquiryCreateView, LeadCreateView, NewsletterSubscribeView,
    NewsletterConfirmView, NewsletterUnsubscribeView,
)

urlpatterns = [
    path('inquiries/', InquiryCreateView.as_view(), name='inquiry-create'),
    path('leads/', LeadCreateView.as_view(), name='lead-create'),
    path('newsletter/subscribe/', NewsletterSubscribeView.as_view(), name='newsletter-subscribe'),
    path('newsletter/confirm/', NewsletterConfirmView.as_view(), name='newsletter-confirm'),
    path('newsletter/unsubscribe/', NewsletterUnsubscribeView.as_view(), name='newsletter-unsubscribe'),
]
