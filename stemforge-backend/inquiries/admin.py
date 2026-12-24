from django.contrib import admin

from .models import Inquiry, Lead, NewsletterSubscriber


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = (
        'audience_type', 'school_name', 'organisation_name', 'contact_name',
        'email', 'phone', 'submitted_at', 'email_sent',
    )
    list_filter = ('audience_type', 'email_sent', 'submitted_at')
    search_fields = (
        'school_name', 'organisation_name', 'contact_name', 'email', 'phone',
    )
    readonly_fields = [field.name for field in Inquiry._meta.fields]

    def has_add_permission(self, request):
        return False


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ('email', 'name', 'source', 'submitted_at', 'email_sent')
    list_filter = ('source', 'email_sent', 'submitted_at')
    search_fields = ('email', 'name')
    readonly_fields = [field.name for field in Lead._meta.fields]

    def has_add_permission(self, request):
        return False


@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ("email", "is_confirmed", "is_active", "subscribed_at", "confirmed_at", "consent_at", "unsubscribed_at")
    list_filter = ("is_confirmed", "is_active", "subscribed_at", "consent_at")
    search_fields = ("email",)
    readonly_fields = [field.name for field in NewsletterSubscriber._meta.fields]

    def has_add_permission(self, request):
        return False
