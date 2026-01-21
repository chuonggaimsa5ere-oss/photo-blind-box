from fastapi.testclient import TestClient
from backend.main import app
from backend.api import routes

client = TestClient(app)

def test_health_check():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "message": "Backend is running"}

def test_api_stats():
    response = client.get("/api/v1/user/stats")
    assert response.status_code == 200
    data = response.json()
    assert "total_cleaned" in data
    assert "level" in data

def test_sync_actions_and_recycle_bin():
    # 1. Sync a delete action
    actions = [
        {"id": "photo_1", "action": "delete", "timestamp": 123456789},
        {"id": "photo_2", "action": "keep", "timestamp": 123456790}
    ]
    response = client.post("/api/v1/sync/actions", json={"actions": actions})
    assert response.status_code == 200
    assert response.json()["synced"] == 2
    
    # Check if stats updated
    stats = client.get("/api/v1/user/stats").json()
    assert stats["total_cleaned"] > 0

    # 2. Check Recycle Bin
    bin_response = client.get("/api/v1/recycle-bin")
    ids = bin_response.json()["ids"]
    assert "photo_1" in ids
    assert "photo_2" not in ids

    # 3. Restore photo_1 (simulated via sync action 'restore')
    restore_action = [
        {"id": "photo_1", "action": "restore", "timestamp": 123456799}
    ]
    client.post("/api/v1/sync/actions", json={"actions": restore_action})
    
    bin_response_after = client.get("/api/v1/recycle-bin")
    ids_after = bin_response_after.json()["ids"]
    assert "photo_1" not in ids_after

def test_purge_recycle_bin():
    # Setup: Delete a photo to put in bin
    client.post("/api/v1/sync/actions", json={"actions": [{"id": "photo_purge", "action": "delete", "timestamp": 1}]})
    
    # Verify in bin
    ids = client.get("/api/v1/recycle-bin").json()["ids"]
    assert "photo_purge" in ids
    
    # Purge
    response = client.post("/api/v1/recycle-bin/purge", json={"ids": ["photo_purge"]})
    assert response.status_code == 200
    assert "photo_purge" in response.json()["ids"]
    
    # Verify gone
    ids_final = client.get("/api/v1/recycle-bin").json()["ids"]
    assert "photo_purge" not in ids_final
