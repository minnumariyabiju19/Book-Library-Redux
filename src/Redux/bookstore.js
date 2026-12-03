import { configureStore } from '@reduxjs/toolkit'
import bookslice from './bookslice'

const bookstore = configureStore({
    reducer: {
        bookreducer: bookslice
    }
})

export default bookstore