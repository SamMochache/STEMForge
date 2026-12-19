from rest_framework import serializers

from .models import Inquiry, Lead


class InquirySerializer(serializers.ModelSerializer):
    # Hidden honeypot: real visitors leave this blank; simple bots often fill it.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = Inquiry
        fields = [
            'audience_type', 'school_name', 'organisation_name', 'contact_name',
            'contact_title', 'school_type', 'student_population', 'phone', 'email',
            'current_stem', 'interested_solutions', 'why_partner', 'preferred_time',
            'additional_notes', 'website',
        ]
        extra_kwargs = {
            'audience_type': {'required': False},
            'school_name': {'required': False, 'allow_blank': True},
            'organisation_name': {'required': False, 'allow_blank': True},
            'contact_title': {'required': False, 'allow_blank': True},
            'school_type': {'required': False, 'allow_blank': True},
            'student_population': {'required': False, 'allow_blank': True},
            'current_stem': {'required': False, 'allow_blank': True},
            'why_partner': {'required': False, 'allow_blank': True},
            'preferred_time': {'required': False, 'allow_blank': True},
            'additional_notes': {'required': False, 'allow_blank': True},
        }

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError('Spam detected.')
        return value

    def validate(self, attrs):
        audience = attrs.get('audience_type', Inquiry.Audience.SCHOOL)
        if audience == Inquiry.Audience.SCHOOL:
            required = {
                'school_name': 'Please provide your school name.',
                'contact_title': 'Please provide your role at the school.',
                'school_type': 'Please select your school type.',
            }
        elif audience == Inquiry.Audience.ORGANISATION:
            required = {'organisation_name': 'Please provide your organisation name.'}
        else:
            required = {}

        errors = {
            field: message for field, message in required.items()
            if not attrs.get(field, '').strip()
        }
        if errors:
            raise serializers.ValidationError(errors)
        return attrs


class LeadSerializer(serializers.ModelSerializer):
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = Lead
        fields = ['email', 'name', 'source', 'website']

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError('Spam detected.')
        return value
