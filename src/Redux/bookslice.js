import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchBooks = createAsyncThunk(
    'books/fetchBooks',
    async (search) => {
        const response = await fetch(
            `https://openlibrary.org/search.json?q=${search}`
        )

        const data = await response.json()

        if (!response.ok) {
            throw new Error('Failed to fetch books')
        }

        return data.docs
    }
)

const bookslice = createSlice({
    name: 'books',
    initialState: {
        searchedBooks: [],
        savedBooks: [],
        loading: false,
        error: ''
    },
    reducers: {
        addToReadingList: (state, action) => {
            const existingBook = state.savedBooks.find(
                book => book.key === action.payload.key
            )
            if (!existingBook) {
                state.savedBooks.push(action.payload)
            }
        },
        removeFromReadingList: (state, action) => {
            state.savedBooks = state.savedBooks.filter(
                book => book.key !== action.payload
            )
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchBooks.pending, (state) => {
            state.loading = true
            state.error = ''
        })

        builder.addCase(fetchBooks.fulfilled, (state, action) => {
            state.searchedBooks = action.payload
            state.loading = false
        })

        builder.addCase(fetchBooks.rejected, (state, action) => {
            state.loading = false
            state.error = action.error.message || 'API failed'
            state.searchedBooks = []
        })
    }
})

export default bookslice.reducer

export const {  addToReadingList,removeFromReadingList} = bookslice.actions