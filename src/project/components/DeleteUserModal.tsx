import React from 'react'
import Button from './Button.tsx'

export default function DeleteUserModal({userToDelete, onCancel, onDelete}: {userToDelete:string, onCancel: () => void, onDelete: () => void}) {


    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <div className = "modal-content">
                    <div>
                        <h3>Do you want to delete the user with id {userToDelete} ?</h3>
                        <p>This action is imposible undo</p>
                    </div>

                    <div className="card-button">
                        <Button 
                            onClick={onCancel}
                            type='button'>
                                Cancel
                        </Button>
                        <Button 
                            onClick={onDelete} 
                            type='button'>
                                Delete
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
