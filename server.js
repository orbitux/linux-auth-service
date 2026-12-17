import express from 'express'
import app from './src/app.js';

const PORT = process.env.PORT || 4000


// running server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})