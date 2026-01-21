from pydantic import BaseModel
from typing import List, Optional

class SyncAction(BaseModel):
    id: str
    action: str  # 'delete', 'keep', 'favorite', 'later', 'restore', 'purge'
    timestamp: int

class SyncRequest(BaseModel):
    actions: List[SyncAction]

class PhotoIdList(BaseModel):
    ids: List[str]

class UserStatsResponse(BaseModel):
    total_cleaned: int
    level: int
    daily_progress: int
