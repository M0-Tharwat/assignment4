//1.1//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const PORT = 3000;
// const DB_PATH = path.join(__dirname, 'users.json');


// app.use(express.json());


// app.post('/user', (req, res) => {
//     const newUser = req.body;

//     try {
        
//         const data = fs.readFileSync(DB_PATH, 'utf8');
//         const users = JSON.parse(data || '[]');

       
//         const emailExists = users.some(user => user.email === newUser.email);

//         if (emailExists) {
//             return res.status(400).json({ message: "Email already exists." });
//         }

       
//         users.push(newUser);
//         fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));

//         res.status(201).json({ message: "User added successfully." });

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Express server running on http://localhost:${PORT}`);
// });
//1.2//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const DB_PATH = path.join(__dirname, 'users.json');

// app.use(express.json());


// app.patch('/user/:id', (req, res) => {
   
//     const id = req.params.id;
//     const updates = req.body;

//     try {
//         const data = fs.readFileSync(DB_PATH, 'utf8');
//         let users = JSON.parse(data || '[]');

        
//         const userIndex = users.findIndex(u => u.id == id);

//         if (userIndex === -1) {
//             return res.status(404).json({ message: "User ID not found." });
//         }

        
//         let updatedFieldName = "data"; 
//         Object.keys(updates).forEach(key => {
//             if (users[userIndex].hasOwnProperty(key)) {
//                 users[userIndex][key] = updates[key];
//                 updatedFieldName = key; 
//             }
//         });

        
//         fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));

//         res.status(200).json({ 
//             message: `User ${updatedFieldName} updated successfully.` 
//         });

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(3000, () => {
//     console.log('Server running on http://localhost:3000');
// });
//1.3//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const DB_PATH = path.join(__dirname, 'users.json');

// app.use(express.json());


// app.delete('/user/:id?', (req, res) => {
    
//     const id = req.params.id || req.body.id;

//     if (!id) {
//         return res.status(400).json({ message: "User ID is required." });
//     }

//     try {
//         const data = fs.readFileSync(DB_PATH, 'utf8');
//         const users = JSON.parse(data || '[]');

//         const userExists = users.some(u => u.id == id);

//         if (!userExists) {
//             return res.status(404).json({ message: "User ID not found." });
//         }

        
//         const updatedUsers = users.filter(u => u.id != id);
//         fs.writeFileSync(DB_PATH, JSON.stringify(updatedUsers, null, 2));

//         res.status(200).json({ message: "User deleted successfully." });

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(3000, () => {
//     console.log('Server running on http://localhost:3000');
// });
//1.4//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const DB_PATH = path.join(__dirname, 'users.json');

// app.use(express.json());


// app.get('/user/getByName', (req, res) => {
   
//     const searchName = req.query.name;

//     if (!searchName) {
//         return res.status(400).json({ message: "Name query parameter is required." });
//     }

//     try {
//         const data = fs.readFileSync(DB_PATH, 'utf8');
//         const users = JSON.parse(data || '[]');

        
//         const user = users.find(u => u.name.toLowerCase() === searchName.toLowerCase());

//         if (user) {
            
//             res.status(200).json(user);
//         } else {
            
//             res.status(404).json({ message: "User name not found." });
//         }

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(3000, () => {
//     console.log('Server running on http://localhost:3000');
// });
//1.5//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const PORT = 3000;
// const DB_PATH = path.join(__dirname, 'users.json');


// app.use(express.json());


// app.get('/user', (req, res) => {
//     try {
        
//         if (!fs.existsSync(DB_PATH)) {
//             return res.status(200).json([]);
//         }

        
//         const data = fs.readFileSync(DB_PATH, 'utf8');
        
        
//         const users = JSON.parse(data || '[]');
        
//         res.status(200).json(users);

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });
//1.6//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const PORT = 3000;
// const DB_PATH = path.join(__dirname, 'users.json');

// app.use(express.json());


// app.get('/user/filter', (req, res) => {
    
//     const minAge = parseInt(req.query.minAge);

//     if (isNaN(minAge)) {
//         return res.status(400).json({ message: "Please provide a valid number for minAge." });
//     }

//     try {
//         const data = fs.readFileSync(DB_PATH, 'utf8');
//         const users = JSON.parse(data || '[]');

       
//         const filteredUsers = users.filter(u => u.age >= minAge);

//         if (filteredUsers.length > 0) {
//             res.status(200).json(filteredUsers);
//         } else {
//             res.status(404).json({ message: "no user found" });
//         }

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Express server running on http://localhost:${PORT}`);
// });
//1.7//
// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const PORT = 3000;
// const DB_PATH = path.join(__dirname, 'users.json');

// app.use(express.json());


// app.get('/user/:id', (req, res) => {
    
//     const { id } = req.params;

//     try {
        
//         const data = fs.readFileSync(DB_PATH, 'utf8');
//         const users = JSON.parse(data || '[]');

        
//         const user = users.find(u => u.id == id);

//         if (user) {
            
//             res.status(200).json(user);
//         } else {
            
//             res.status(404).json({ message: "User not found." });
//         }

//     } catch (error) {
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });