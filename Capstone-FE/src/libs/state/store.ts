import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query/react';
import storage from 'redux-persist/lib/storage';
import { persistReducer } from 'redux-persist';
import persistStore from 'redux-persist/es/persistStore';

// Import new reducer
import { authApi } from '@/services/auth';
import authReducer from '@/libs/features/auth/authSlice';
import { attendanceApi } from '@/services/attendance';
import { profileApi } from '@/services/profile';
import { accountApi } from '@/services/account';
import { systemApi } from '@/services/system';
import { academicApi } from '@/services/academic';
import { classApi } from '@/services/class';
import { scheduleApi } from '@/services/schedule';
import { schoolApi } from '@/services/school';

const persistConfig = {
  key: 'root',
  storage
};

const rootReducer = combineReducers({
  auth: authReducer,
  [authApi.reducerPath]: authApi.reducer,
  [systemApi.reducerPath]: systemApi.reducer,
  [attendanceApi.reducerPath]: attendanceApi.reducer,
  [profileApi.reducerPath]: profileApi.reducer,
  [accountApi.reducerPath]: accountApi.reducer,
  [academicApi.reducerPath]: academicApi.reducer,
  [classApi.reducerPath]: classApi.reducer,
  [scheduleApi.reducerPath]: scheduleApi.reducer,
  [schoolApi.reducerPath]: schoolApi.reducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware: any) => {
    return getDefaultMiddleware({ serializableCheck: false }).concat(
      authApi.middleware,
      systemApi.middleware,
      attendanceApi.middleware,
      profileApi.middleware,
      accountApi.middleware,
      academicApi.middleware,
      classApi.middleware,
      scheduleApi.middleware,
      schoolApi.middleware
    );
  }
});

setupListeners(store.dispatch);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
