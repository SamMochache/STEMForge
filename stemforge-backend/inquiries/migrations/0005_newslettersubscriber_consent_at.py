# Record the timestamp at which a subscriber gave explicit consent.
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("inquiries", "0004_newslettersubscriber"),
    ]

    operations = [
        migrations.AddField(
            model_name="newslettersubscriber",
            name="consent_at",
            field=models.DateTimeField(blank=True, null=True),
        ),
    ]
