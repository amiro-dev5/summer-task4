from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status


def custom_exception_handler(exc, context):
    """
    Custom exception handler to provide consistent JSON error responses across all REST API endpoints.
    """
    response = exception_handler(exc, context)

    if response is not None:
        customized_response = {
            "success": False,
            "status_code": response.status_code,
            "error": {
                "type": exc.__class__.__name__,
                "details": response.data
            }
        }
        response.data = customized_response
    else:
        customized_response = {
            "success": False,
            "status_code": status.HTTP_500_INTERNAL_SERVER_ERROR,
            "error": {
                "type": "InternalServerError",
                "details": "An unexpected server error occurred. Please try again later."
            }
        }
        response = Response(customized_response, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    return response