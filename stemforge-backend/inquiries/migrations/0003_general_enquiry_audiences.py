from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('inquiries', '0002_lead'),
    ]

    operations = [
        migrations.AddField(
            model_name='inquiry',
            name='audience_type',
            field=models.CharField(
                choices=[
                    ('school', 'School / learning institution'),
                    ('parent', 'Parent / guardian'),
                    ('learner', 'Learner'),
                    ('organisation', 'Organisation / partner'),
                ],
                default='school',
                max_length=20,
            ),
        ),
        migrations.AddField(
            model_name='inquiry',
            name='organisation_name',
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.AlterField(
            model_name='inquiry',
            name='school_name',
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.AlterField(
            model_name='inquiry',
            name='contact_title',
            field=models.CharField(blank=True, max_length=255),
        ),
        migrations.AlterField(
            model_name='inquiry',
            name='school_type',
            field=models.CharField(blank=True, max_length=100),
        ),
        migrations.AlterField(
            model_name='inquiry',
            name='why_partner',
            field=models.TextField(blank=True),
        ),
    ]
