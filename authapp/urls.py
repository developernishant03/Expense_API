from django.urls import path, include
from django.contrib import admin
from . import views
from .views import ExpenseViewSet
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import (TokenObtainPairView,TokenRefreshView,)
from django.conf import settings
from django.conf.urls.static import static



router = DefaultRouter()

router.register(
    'expenses',
    ExpenseViewSet,
    basename='expense'
)


urlpatterns = [

        path('', views.index),
        path('api/',  include(router.urls)),
        path('api/token/', TokenObtainPairView.as_view()),
        path('api/token/refresh/', TokenRefreshView.as_view()),
        path('api/summary/', views.expense_summary, name='expense-summary'),
        path('api/category-summary/', views.category_summary),
        path('api/monthly-summary/', views.monthly_summary),


]

urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)
