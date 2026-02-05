import React, { useEffect, useState } from 'react'
import { IUsersResponse } from '../IUsersResponse'
import { ApiFactory } from '../ApiFactory.ts';
import Title from '../components/Title.tsx';
import { useNavigate } from 'react-router-dom';
import CardUserData from '../components/CardUserData.tsx';
import { ApiError } from '../ApiError.ts';
import DeleteUserModal from '../components/DeleteUserModal.tsx';

export default function AllUsers() {
    const [users, setUsers] = useState<IUsersResponse[]>([]);
    const[userId, setUserId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const deleteUser = async (userId: string) => {
      try{
        const userApi = ApiFactory.getUserApi();
        await userApi.deleteUser(userId);
        await fetchUsers();
      }catch(err){
        if(err instanceof ApiError){ setError(err.getUserMessage());}
              else {setError("No waited error");}
      }
    }

    const fetchUsers = async () => {
        try {
          const userApi = ApiFactory.getUserApi();
          const response = await userApi.getAllUsers();

          setUsers(response.data);
        } catch (error) {
          console.error(error);
        }
    };

    useEffect(() => {
    fetchUsers();
    }, []);

    const navigate = useNavigate();

    const editUser = (userId: string) => {
      navigate(`/signup/${userId}`);
    }

    const selectUserToDelete = (userId: string) => {
      setUserId(userId);
    }

    const closeDeleteModal = () =>{
      setUserId(null);
    }

  return (
    <>
        <div className = "container">
          <Title text = {"Get all users"}/>
          <article className = "elements">
            {users.map(user => (
              <CardUserData 
                user={user} 
                editUser={editUser} 
                deleteUser={selectUserToDelete}
              />
            ))}
            {userId && (
              <DeleteUserModal
                onCancel={closeDeleteModal}
                userToDelete={userId}
                onDelete={() => {deleteUser(userId);
                  closeDeleteModal();
              }}/>
            )}
          </article>
        </div>
    </>
  )
}
