# 🌍 Wanderlust

A full-stack travel accommodation booking web application inspired by Airbnb. Users can explore destinations, create listings, upload images, leave reviews, and manage their own properties through a secure authentication system.

---

## 🚀 Features

- 🔐 User Authentication (Signup, Login, Logout)
- 🏡 Create, Edit & Delete Listings
- 📸 Image Upload using Cloudinary
- ⭐ Add and Delete Reviews
- 👤 Authorization (Only owners can edit/delete their listings)
- 🗺️ Interactive Maps using Mapbox
- 🔍 Browse all travel destinations
- 📱 Responsive UI
- ⚠️ Error Handling & Validation
- 🔒 Secure Password Hashing using Passport.js

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- EJS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- Passport.js
- Express Session

### Cloud Services
- Cloudinary (Image Storage)
- Mapbox (Maps & Geocoding)

---

## 📂 Project Structure

```
Wanderlust/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── utils/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── views/
│   ├── layouts/
│   ├── listings/
│   ├── reviews/
│   └── users/
│
├── app.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/wanderlust.git
```

### 2. Navigate to project folder

```bash
cd wanderlust
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create `.env`

Create a `.env` file in the root directory.

```env
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_token

ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret
```

### 5. Start the server

```bash
npm start
```

or

```bash
node app.js
```

The application will run at:

```
http://localhost:8080
```

---

## 📸 Screenshots

### Home Page

(Add Screenshot Here)

### Listing Details

(Add Screenshot Here)

### Create Listing

(Add Screenshot Here)

### Login Page

(Add Screenshot Here)

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| CLOUD_NAME | Cloudinary Cloud Name |
| CLOUD_API_KEY | Cloudinary API Key |
| CLOUD_API_SECRET | Cloudinary Secret |
| MAP_TOKEN | Mapbox Access Token |
| ATLASDB_URL | MongoDB Atlas URL |
| SECRET | Express Session Secret |

---

## 📦 Dependencies

- Express
- MongoDB
- Mongoose
- Passport.js
- Passport Local
- Cloudinary
- Multer
- Bootstrap
- EJS
- Joi
- Method Override
- Connect Flash
- Express Session
- Dotenv

---

## 🔒 Authentication Flow

- User Signup
- User Login
- Session Creation
- Protected Routes
- Authorization Middleware
- Logout

---

## 🌟 Future Improvements

- Booking System
- Payment Gateway Integration
- Wishlist Feature
- Search & Filters
- User Profiles
- Admin Dashboard
- Chat Between Host & Guest
- Email Notifications

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Create a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Aman Gupta**

- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourprofile

---

⭐ If you like this project, don't forget to give it a star on GitHub!
