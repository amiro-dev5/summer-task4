from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class Student(models.Model):
    """
    Model representing a student academic record and technical skill performance.
    """
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=100)
    gpa = models.FloatField(
        validators=[
            MinValueValidator(0.0),
            MaxValueValidator(4.0)
        ]
    )
    skills = models.JSONField(default=list, help_text="List of student technical skills")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.department})"