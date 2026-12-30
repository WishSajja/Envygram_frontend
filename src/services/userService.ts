import type { ProfileFormData } from "../Components/ProfileModal/ProfileModal";
import api from "./api";

export interface userDataSchema {
    id:number,
    username?: string,
    firstName?: string,
    lastName?: string,
    worksAt?: string,
    relationshipStatus?: string,
    livesIn?: string,
    country?: string,
    occupation?: string,
    profileImage?: File | null,
    coverImage?: File | null,
}

export const updateProfile = async (data: ProfileFormData) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            const formKey = key.charAt(0).toUpperCase() + key.slice(1);
            
            if(typeof value == "string" || value instanceof Blob){
                formData.append(formKey, value);
            }
            
        }
    });

    const response = await api.patch("user/update", formData);

    return response.data;
};