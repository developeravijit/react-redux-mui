import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
    name: String
    email: String
}

interface userState {
    user: User | null;
}

const initialState: userState = {
    user: null
}

const userSlice = createSlice({
    name: "user",

    initialState,

    reducers: {
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload
        },

        updateUserName: (state, action: PayloadAction<string>) => {
            state.user.name = action.payload
        },

        updateEmail: (state, action: PayloadAction<string>) => {
            state.user.email = action.payload
        },
        clearUser: (state) => {
            state.user = null
        }

    }
})


export const { setUser, updateUserName, updateEmail, clearUser } = userSlice.actions
export const userReducer = userSlice.reducer