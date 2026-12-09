from django.db import models
from django.contrib.auth.models import User

class Expense(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=50)
    description = models.TextField(blank=True)
    expense_date = models.DateField()
    receipt = models.ImageField(
        upload_to='receipts/',
        blank=True,
        null=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

#OneToOneField = 1 user 1 profile
#CASCADE = user delete all data delete
class Profile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )
    
    phone = models.CharField(
        max_length=15,
        blank=True
    )

    def __str__(self):
        return self.user.username    