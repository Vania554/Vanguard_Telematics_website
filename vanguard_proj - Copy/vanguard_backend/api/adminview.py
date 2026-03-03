from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Product, PreBooking

class AdminDashboardView(APIView):

    def get(self, request):
        total_products = Product.objects.count()
        total_prebookings = PreBooking.objects.count()
        total_revenue = sum(
            booking.price for booking in PreBooking.objects.all()
            if hasattr(booking, "price")
        )

        return Response({
            "total_products": total_products,
            "total_prebookings": total_prebookings,
            "total_revenue": total_revenue
        })