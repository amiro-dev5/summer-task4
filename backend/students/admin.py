from django.contrib import admin
from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'department', 'gpa', 'created_at')
    search_fields = ('first_name', 'last_name', 'email', 'department')
    list_filter = ('department', 'created_at')