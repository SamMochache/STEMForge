from django.urls import path

from .views import (\n    InquiryCreateView, LeadCreateView, NewsletterSubscribeView,\n    NewsletterConfirmView, NewsletterUnsubscribeView,\n)

urlpatterns = [
    path('inquiries/', InquiryCreateView.as_view(), name='inquiry-create'),
    path('leads/', LeadCreateView.as_view(), name='lead-create'),\n    path('newsletter/subscribe/', NewsletterSubscribeView.as_view(), name='newsletter-subscribe'),\n    path('newsletter/confirm/', NewsletterConfirmView.as_view(), name='newsletter-confirm'),\n    path('newsletter/unsubscribe/', NewsletterUnsubscribeView.as_view(), name='newsletter-unsubscribe'),
]
