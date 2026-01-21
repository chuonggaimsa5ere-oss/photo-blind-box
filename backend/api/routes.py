from fastapi import APIRouter, HTTPException, Body
from backend.api.schemas import SyncRequest, UserStatsResponse, PhotoIdList

router = APIRouter()

# In-memory storage for MVP (will use database later)
# Stores IDs of photos that have been "processed" (deleted/kept) to avoid showing them again
PROCESSED_PHOTOS = set()
RECYCLE_BIN = set() # IDs in recycle bin
STATS = {
    "total_cleaned": 0,
    "level": 1,
    "daily_progress": 0
}

@router.get("/user/stats", response_model=UserStatsResponse)
def get_stats():
    """Get global user statistics"""
    return STATS

@router.post("/sync/actions")
def sync_actions(request: SyncRequest):
    """Sync user swipe actions to backend"""
    global STATS
    count = 0
    for item in request.actions:
        PROCESSED_PHOTOS.add(item.id)
        if item.action == 'delete':
            RECYCLE_BIN.add(item.id)
            count += 1
        elif item.action == 'restore':
            if item.id in RECYCLE_BIN:
                RECYCLE_BIN.remove(item.id)
        elif item.action == 'purge':
            if item.id in RECYCLE_BIN:
                RECYCLE_BIN.remove(item.id)
                # In real app: this is where we'd confirm permanent deletion if we stored files
                
    if count > 0:
        STATS["total_cleaned"] += count
        STATS["daily_progress"] = min(100, STATS["daily_progress"] + (count * 5))
        
    return {"synced": len(request.actions), "current_bin_size": len(RECYCLE_BIN)}

@router.get("/recycle-bin")
def get_recycle_bin():
    """Get list of photo IDs in recycle bin"""
    return {"ids": list(RECYCLE_BIN)}

@router.post("/recycle-bin/purge", response_model=PhotoIdList)
def purge_recycle_bin(ids: PhotoIdList):
    """Confirm final deletion of photos"""
    # This just acknowledges the purge. Client side does the actual file deletion.
    # Backend removes them from 'RECYCLE_BIN' tracking.
    removed = []
    for pid in ids.ids:
        if pid in RECYCLE_BIN:
            RECYCLE_BIN.remove(pid)
            removed.append(pid)
    return {"ids": removed}
