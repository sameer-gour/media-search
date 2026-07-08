import { configureStore, ReducerType } from "@reduxjs/toolkit";
import searchReduser from './Features/SearchSlice'

export const Store = configureStore(
    {
        reducer:{
            search:searchReduser,
        }
    }
) 
