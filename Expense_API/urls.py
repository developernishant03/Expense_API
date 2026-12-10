from django.contrib import admin
from django.urls import path, include
from django.shortcuts import redirect

urlpatterns = [
    path('admin/', admin.site.urls),
    # Redirect root URL to login page
    path('', lambda request: redirect('/login/')),
    path('', include('authapp.urls')),
]
