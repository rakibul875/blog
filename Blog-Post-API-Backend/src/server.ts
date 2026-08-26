import app from "./app.js";
import connectDB from "./db/connect.js";

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Express Server Running on port ${PORT}`);
    });
});
