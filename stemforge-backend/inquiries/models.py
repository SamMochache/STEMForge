from django.db import models


class Inquiry(models.Model):
    """
    A public enquiry from a school, family, learner or potential partner.
    Every submission is persisted before its notification email is attempted.
    """

    class Audience(models.TextChoices):
        SCHOOL = 'school', 'School / learning institution'
        PARENT = 'parent', 'Parent / guardian'
        LEARNER = 'learner', 'Learner'
        ORGANISATION = 'organisation', 'Organisation / partner'

    audience_type = models.CharField(
        max_length=20, choices=Audience.choices, default=Audience.SCHOOL
    )

    # Institution details are optional for non-institutional enquiries.
    school_name = models.CharField(max_length=255, blank=True)
    organisation_name = models.CharField(max_length=255, blank=True)
    contact_name = models.CharField(max_length=255)
    contact_title = models.CharField(max_length=255, blank=True)
    school_type = models.CharField(max_length=100, blank=True)
    student_population = models.CharField(max_length=100, blank=True)

    # Contact information
    phone = models.CharField(max_length=50)
    email = models.EmailField()

    # Interests and context
    current_stem = models.TextField(blank=True)
    interested_solutions = models.JSONField(default=list, blank=True)
    why_partner = models.TextField(blank=True)
    preferred_time = models.CharField(max_length=100, blank=True)
    additional_notes = models.TextField(blank=True)

    # Bookkeeping
    submitted_at = models.DateTimeField(auto_now_add=True)
    email_sent = models.BooleanField(default=False)
    email_error = models.TextField(blank=True)

    class Meta:
        ordering = ['-submitted_at']

    def __str__(self):
        subject = self.school_name or self.organisation_name or self.get_audience_type_display()
        return f'{subject} — {self.contact_name} ({self.submitted_at:%Y-%m-%d})'


class Lead(models.Model):
    """A low-commitment lead requesting a free resource."""
    email = models.EmailField()
    name = models.CharField(max_length=255, blank=True)
    source = models.CharField(max_length=100, default='starter_guide')
    submitted_at = models.DateTimeField(auto_now_add=True)
    email_sent = models.BooleanField(default=False)
    email_error = models.TextField(blank=True)

    class Meta:
        ordering = ['-submitted_at']

    def __str__(self):
        return f'{self.email} — {self.source} ({self.submitted_at:%Y-%m-%d})'


class NewsletterSubscriber(models.Model):
    """A visitor who explicitly opted in to STEMForge newsletter updates."""

    email = models.EmailField(unique=True)
    is_confirmed = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    confirmed_at = models.DateTimeField(null=True, blank=True)
    consent_at = models.DateTimeField(null=True, blank=True)
    unsubscribed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-subscribed_at"]

    def __str__(self):
        return self.email
