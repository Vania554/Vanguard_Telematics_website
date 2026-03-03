from django.db import models

# Create your models here.
class Contact(models.Model):
    name=models.CharField(max_length=122)
    phone_no=models.IntegerField()
    email=models.EmailField()
    message=models.TextField()
    created_at=models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
     return self.name
    
class PreBooking(models.Model):
   name=models.CharField(max_length=122)
   email=models.EmailField()
   phone=models.IntegerField()
   quantity=models.IntegerField()
   address=models.TextField()
   created_at=models.DateTimeField(auto_now_add=True)

   def __str__(self):
    return self.name
   
class Product(models.Model):
    title = models.CharField(max_length=200)
    price = models.FloatField()
    description = models.TextField()

    def __str__(self):
        return self.title
