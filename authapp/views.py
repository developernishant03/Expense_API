from django.http import HttpResponse
from .serializers import ExpenseSerializer
from rest_framework.viewsets import ModelViewSet
from .models import Expense
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from django.db.models import Sum
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models.functions import ExtractMonth
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import status



def index(request):

  return HttpResponse("Hello World")

class ExpenseViewSet(ModelViewSet):

    parser_classes = [
    JSONParser,    
    MultiPartParser,
    FormParser
]

    permission_classes = [IsAuthenticated]

    queryset = Expense.objects.all()

    serializer_class = ExpenseSerializer  

    filter_backends = [DjangoFilterBackend,SearchFilter,OrderingFilter]
    filterset_fields = ['category']

    search_fields = [
    'title',
    'category'
]
    ordering_fields = [
    'amount',
    'expense_date'
]
    
    

#User A logs in
#↓
#Creates expense
#↓
#Expense automatically belongs to User A
#No need to send user id in Postman.
#Admin user can see all data

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
         return Expense.objects.all()

        return Expense.objects.filter(user=user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

#Registration

@api_view(['POST'])
def register_user(request):

    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if User.objects.filter(
        username=username
    ).exists():

        return Response(
            {
                'error':
                'Username already exists'
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    User.objects.create_user(
        username=username,
        email=email,
        password=password
    )

    return Response(
        {
            'message':
            'User registered successfully'
        }
    )
    
#Expense Summary
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def expense_summary(request):

    if request.user.is_staff:
        total = Expense.objects.aggregate(
            total_expense=Sum('amount')
        )
    else:
        total = Expense.objects.filter(
            user=request.user
        ).aggregate(
            total_expense=Sum('amount')
        )

    return Response(total)


#category-wise summary
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def category_summary(request):

    queryset = Expense.objects.filter(
        user=request.user
    )

    if request.user.is_staff:
        queryset = Expense.objects.all()

    data = queryset.values(
        'category'
    ).annotate(
        total=Sum('amount')
    )

    return Response(data)


#Month-Wise summary
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def monthly_summary(request):

    queryset = Expense.objects.filter(
        user=request.user
    )

    if request.user.is_staff:
        queryset = Expense.objects.all()

    data = queryset.annotate(
        month=ExtractMonth('expense_date')
    ).values(
        'month'
    ).annotate(
        total=Sum('amount')
    ).order_by('month')

    return Response(data)


def login_page(request):
    return render(
        request,
        'login.html'
    )

def dashboard_page(request):
    return render(
        request,
        'dashboard.html'
    )

def expense_page(request):
    return render(request, 'expenses.html')

def add_expense_page(request):
    return render(request, 'add_expense.html')

def edit_expense_page(request, pk):
    return render(request, 'edit_expense.html',{'expense_id': pk})

def register_page(request):
    return render(
        request,
        'register.html'
    )