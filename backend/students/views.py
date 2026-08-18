from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q

from .models import Student
from .serializers import StudentSerializer


class StudentViewSet(viewsets.ModelViewSet):
    """
    ViewSet providing standard CRUD operations and custom performance analytics for students.
    """
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    def get_queryset(self):
        """
        Optionally filter students by department or skill query parameters.
        """
        queryset = Student.objects.all()
        department = self.request.query_params.get('department', None)
        skill = self.request.query_params.get('skill', None)

        if department:
            queryset = queryset.filter(department__iexact=department)

        if skill:
            queryset = queryset.filter(skills__icontains=skill)

        return queryset

    @action(detail=True, methods=['get'], url_path='analytics')
    def analytics(self, request, pk=None):
        """
        Calculates academic standing and technical skill proficiency matrix for a specific student.
        """
        student = self.get_object()

        # Academic Standing Calculation
        if student.gpa >= 3.75:
            academic_standing = "First Class Honors"
            status_color = "success"
        elif student.gpa >= 3.0:
            academic_standing = "Good Standing"
            status_color = "info"
        elif student.gpa >= 2.0:
            academic_standing = "Satisfactory"
            status_color = "warning"
        else:
            academic_standing = "Academic Warning"
            status_color = "danger"

        # Skill Level Matrix Evaluation
        skill_count = len(student.skills) if isinstance(student.skills, list) else 0
        if skill_count >= 5:
            skill_matrix_level = "Advanced Practitioner"
        elif skill_count >= 3:
            skill_matrix_level = "Intermediate Developer"
        elif skill_count >= 1:
            skill_matrix_level = "Beginner Explorer"
        else:
            skill_matrix_level = "No Skills Registered"

        analytics_payload = {
            "student_id": student.id,
            "full_name": f"{student.first_name} {student.last_name}",
            "gpa": student.gpa,
            "academic_standing": academic_standing,
            "status_indicator": status_color,
            "total_skills_count": skill_count,
            "skill_matrix_level": skill_matrix_level,
            "registered_skills": student.skills
        }

        return Response({
            "success": True,
            "data": analytics_payload
        }, status=status.HTTP_200_OK)