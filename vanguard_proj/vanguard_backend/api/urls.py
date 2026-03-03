from django.urls import path
from .views import *
from.adminview import *

urlpatterns = [
    path('contact/', ContactCreateView.as_view(), name="contact"),
    path("prebooking/", PreBookingCreateView.as_view(), name="prebooking"),
    path("admin/dashboard/", AdminDashboardView.as_view()),
    path("admin/prebookings/", PreBookingListView.as_view()),
     path("admin/add-product/", AddProductView.as_view()),
]