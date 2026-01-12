from fastapi import APIRouter, Depends, HTTPException,  File, UploadFile
from core.supabase import supabase
from schemas.profile import ProfileUpdate
from core.auth import get_current_user
from datetime import datetime
profile = APIRouter(prefix='/profile')

@profile.get("")
def me(user=Depends(get_current_user)):
    profile = supabase.table("profiles").select("*").eq("user_id", user.id).single().execute()
    return profile.data


@profile.put("", response_model= ProfileUpdate )
def update_profile(profile_data: ProfileUpdate, user=Depends(get_current_user)):
    try:
        # Update user profile based on the current user's ID (user_id)
        response = supabase.table("profiles").update({
            "full_name": profile_data.full_name,
            "about": profile_data.about,
            "skills": profile_data.skills,
            "experience": profile_data.experience,
            "major": profile_data.major,
            "address": profile_data.address,
            "image": profile_data.image,  # Save the image URL
        }).eq("user_id",user.id).execute()

        return profile_data

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")
    
@profile.post("/upload-image/")
async def upload_image(file: UploadFile = File(...), user=Depends(get_current_user)):
    try:
        file_content = await file.read()

        if file.content_type not in ["image/jpeg", "image/png"]:
            raise HTTPException(status_code=400, detail="Invalid file type. Please upload a JPEG or PNG image.")

        MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB
        if len(file_content) > MAX_FILE_SIZE:
            raise HTTPException(status_code=400, detail="File size exceeds 5MB. Please upload a smaller file.")

        file_ext = file.filename.split(".")[-1]
        file_path = f"{user.id}-{str(int(datetime.now().timestamp()))}.{file_ext}"
        
        response = supabase.storage.from_("avatars").upload(file_path, file_content)
        
        public_url_data = supabase.storage.from_("avatars").get_public_url(file_path)
       
        return {"public_url": public_url_data}

    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")