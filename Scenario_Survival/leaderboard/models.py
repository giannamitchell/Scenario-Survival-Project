from django.db import models

class Score(models.Model):
    email = models.EmailField()
    score = models.IntegerField()
    scenario = models.CharField(max_length=50)
    survived = models.BooleanField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.email} - {self.score}"

# Create your models here.
