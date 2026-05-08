from django.test import TestCase

from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import Score

class LeaderboardAPITests(APITestCase):
    def setUp(self):
        # This runs before EVERY test to set up a clean, isolated database state
        self.list_url = reverse('score-list')
        
        # Create one initial score to test retrieving and deleting
        self.base_score = Score.objects.create(
            email="veteran@example.com",
            score=5000,
            scenario="zombie",
            survived=True
        )
        
        # A valid payload to test creating new scores
        self.valid_payload = {
            "email": "newbie@example.com",
            "score": 1200,
            "scenario": "forest",
            "survived": False
        }

    # --- READ (GET) TESTS ---
    
    def test_1_get_all_scores_status_code(self):
        """Test that the leaderboard endpoint is up and running."""
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_2_get_all_scores_returns_list(self):
        """Test that the endpoint correctly returns the items in the DB."""
        response = self.client.get(self.list_url)
        # Should be 1 because setUp creates one base_score
        self.assertEqual(len(response.data), 1) 

    def test_3_get_single_score_status_code(self):
        """Test that we can request a specific score by its ID."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_4_get_single_score_data_matches(self):
        """Test that the specific score returns the correct data."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        response = self.client.get(detail_url)
        self.assertEqual(response.data['email'], "veteran@example.com")

    def test_5_get_non_existent_score_returns_404(self):
        """Test that asking for a score that doesn't exist throws a 404."""
        detail_url = reverse('score-detail', args=[9999])
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


    # --- CREATE (POST) TESTS ---

    def test_6_create_score_status_code(self):
        """Test that posting a valid score returns a 201 Created status."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_7_create_score_increases_db_count(self):
        """Test that posting a score actually adds it to the database."""
        initial_count = Score.objects.count()
        self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(Score.objects.count(), initial_count + 1)

    def test_8_create_score_saves_correct_email(self):
        """Test that the API saves the email correctly."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.data['email'], "newbie@example.com")

    def test_9_create_score_saves_correct_score_value(self):
        """Test that the API saves the integer score correctly."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.data['score'], 1200)

    def test_10_create_score_saves_correct_scenario(self):
        """Test that the API saves the scenario string correctly."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.data['scenario'], "forest")

    def test_11_create_score_missing_email_fails(self):
        """Test that the API rejects a payload missing required fields."""
        bad_payload = {"score": 500, "scenario": "desert", "survived": True}
        response = self.client.post(self.list_url, bad_payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


    # --- DELETE TESTS ---

    def test_12_delete_score_status_code(self):
        """Test that deleting a score returns a 204 No Content status."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        response = self.client.delete(detail_url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_13_delete_score_removes_from_db(self):
        """Test that deleting actually removes the item from the database."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        self.client.delete(detail_url)
        self.assertEqual(Score.objects.count(), 0)

    def test_14_delete_non_existent_score_returns_404(self):
        """Test that trying to delete a ghost score safely returns 404."""
        detail_url = reverse('score-detail', args=[9999])
        response = self.client.delete(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_15_delete_score_prevents_subsequent_gets(self):
        """Test that after a score is deleted, it can no longer be retrieved."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        self.client.delete(detail_url)
        
        # Try to GET the score we just deleted
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
    def test_1_get_all_scores_status_code(self):
        """Test that the leaderboard endpoint is up and running."""
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_2_get_all_scores_returns_list(self):
        """Test that the endpoint correctly returns the items in the DB."""
        response = self.client.get(self.list_url)
        # Should be 1 because setUp creates one base_score
        self.assertEqual(len(response.data), 1) 

    def test_3_get_single_score_status_code(self):
        """Test that we can request a specific score by its ID."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_4_get_single_score_data_matches(self):
        """Test that the specific score returns the correct data."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        response = self.client.get(detail_url)
        self.assertEqual(response.data['email'], "veteran@example.com")

    def test_5_get_non_existent_score_returns_404(self):
        """Test that asking for a score that doesn't exist throws a 404."""
        detail_url = reverse('score-detail', args=[9999])
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


    # --- CREATE (POST) TESTS ---

    def test_6_create_score_status_code(self):
        """Test that posting a valid score returns a 201 Created status."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_7_create_score_increases_db_count(self):
        """Test that posting a score actually adds it to the database."""
        initial_count = Score.objects.count()
        self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(Score.objects.count(), initial_count + 1)

    def test_8_create_score_saves_correct_email(self):
        """Test that the API saves the email correctly."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.data['email'], "newbie@example.com")

    def test_9_create_score_saves_correct_score_value(self):
        """Test that the API saves the integer score correctly."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.data['score'], 1200)

    def test_10_create_score_saves_correct_scenario(self):
        """Test that the API saves the scenario string correctly."""
        response = self.client.post(self.list_url, self.valid_payload, format='json')
        self.assertEqual(response.data['scenario'], "forest")

    def test_11_create_score_missing_email_fails(self):
        """Test that the API rejects a payload missing required fields."""
        bad_payload = {"score": 500, "scenario": "desert", "survived": True}
        response = self.client.post(self.list_url, bad_payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


    # --- DELETE TESTS ---

    def test_12_delete_score_status_code(self):
        """Test that deleting a score returns a 204 No Content status."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        response = self.client.delete(detail_url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_13_delete_score_removes_from_db(self):
        """Test that deleting actually removes the item from the database."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        self.client.delete(detail_url)
        self.assertEqual(Score.objects.count(), 0)

    def test_14_delete_non_existent_score_returns_404(self):
        """Test that trying to delete a ghost score safely returns 404."""
        detail_url = reverse('score-detail', args=[9999])
        response = self.client.delete(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_15_delete_score_prevents_subsequent_gets(self):
        """Test that after a score is deleted, it can no longer be retrieved."""
        detail_url = reverse('score-detail', args=[self.base_score.id])
        self.client.delete(detail_url)
        
        # Try to GET the score we just deleted
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
    
    def test_16_integration_full_user_lifecycle(self):
        """INTEGRATION TEST: Simulates a full user journey from create to delete."""
        
        # Step 1: User finishes a game and posts a score
        new_score_data = {
            "email": "integration_tester@example.com",
            "score": 8500,
            "scenario": "volcano",
            "survived": True
        }
        create_response = self.client.post(self.list_url, new_score_data, format='json')
        self.assertEqual(create_response.status_code, status.HTTP_201_CREATED)
        score_id = create_response.data['id']

        # Step 2: User visits the leaderboard to see their score
        list_response = self.client.get(self.list_url)
        # Check that our specific email is in the returned JSON string
        self.assertContains(list_response, "integration_tester@example.com")

        # Step 3: User decides to delete their score
        detail_url = reverse('score-detail', args=[score_id])
        delete_response = self.client.delete(detail_url)
        self.assertEqual(delete_response.status_code, status.HTTP_204_NO_CONTENT)

        # Step 4: User refreshes the leaderboard, verifying it is gone
        final_list_response = self.client.get(self.list_url)
        self.assertNotContains(final_list_response, "integration_tester@example.com")