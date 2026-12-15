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

        path('', views.login_page, name='login'),
        path('api/',  include(router.urls)),
        path('api/token/', TokenObtainPairView.as_view()),
        path('api/token/refresh/', TokenRefreshView.as_view()),
        path('api/summary/', views.expense_summary, name='expense-summary'),
        path('api/category-summary/', views.category_summary),
        path('api/monthly-summary/', views.monthly_summary),
        path('login/', views.login_page, name='login'),
        path('dashboard/', views.dashboard_page, name='dashboard'),
        path('expenses/', views.expense_page, name='expenses'),
        path('add-expense/', views.add_expense_page, name='add-expense'),
        path('edit-expense/<int:pk>/', views.edit_expense_page,name='edit-expense'),
        path('api/register/', views.register_user, name='register'),
        path('register/', views.register_page,name='register'),


]

urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)
