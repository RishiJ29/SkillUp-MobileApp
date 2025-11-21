import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface Course {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  status: string;
}

interface CoursesState {
  items: Course[];
  loading: boolean;
  error: string | null;
}

const initialState: CoursesState = {
  items: [],
  loading: false,
  error: null,
};

// Simulated campus/education course data
const simulatedCourses: Course[] = [
  {
    id: 1,
    title: 'Introduction to Computer Science',
    description: 'Learn the basics of computer science and programming.',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=60',
    status: 'Active',
  },
  {
    id: 2,
    title: 'Business Management',
    description: 'Fundamentals of business and management principles.',
    thumbnail: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=60',
    status: 'Popular',
  },
  {
    id: 3,
    title: 'Digital Marketing',
    description: 'Master digital marketing strategies and tools.',
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=60',
    status: 'Active',
  },
  {
    id: 4,
    title: 'Psychology 101',
    description: 'Explore the fundamentals of psychology.',
    thumbnail: 'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=60',
    status: 'Active',
  },
  {
    id: 5,
    title: 'Graphic Design Basics',
    description: 'Introduction to graphic design concepts and tools.',
    thumbnail: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=60',
    status: 'Popular',
  },
];

export const fetchCourses = createAsyncThunk('courses/fetchCourses', async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return simulatedCourses;
});

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch courses';
      });
  },
});

export default coursesSlice.reducer;
