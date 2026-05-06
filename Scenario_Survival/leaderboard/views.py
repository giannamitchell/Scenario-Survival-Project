from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from .models import Score
from .serializers import ScoreSerializer

class ScoreListCreate(generics.ListCreateAPIView):
    # Fetch the top 50 highest scores
    queryset = Score.objects.all().order_by('-score')[:50]
    serializer_class = ScoreSerializer

class ScoreDetail(generics.RetrieveDestroyAPIView):
    queryset = Score.objects.all()
    serializer_class = ScoreSerializer