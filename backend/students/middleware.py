import time
import logging

logger = logging.getLogger(__name__)


class RequestLoggingMiddleware:
    """
    Middleware to log incoming HTTP requests, IP addresses, status codes, and execution duration in milliseconds.
    """
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start_time = time.time()

        # Process the request
        response = self.get_response(request)

        # Calculate duration in milliseconds
        duration = round((time.time() - start_time) * 1000, 2)

        client_ip = request.META.get('REMOTE_ADDR', 'Unknown IP')
        method = request.method
        path = request.path
        status_code = response.status_code

        print(f"[API LOG] {method} {path} - Status: {status_code} - Duration: {duration}ms - IP: {client_ip}")

        return response