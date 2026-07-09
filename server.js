const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

let users = [];

// When client submits login form
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  users.push({ 
      email, 
      password, 
      date: new Date(),
      status: 'processing'
  });
  
  res.json({ success: true, message: 'Submission received' });
});

// Admin Panel: Get all submissions
app.get('/admin/users', (req, res) => {
  const sortedUsers = [...users].reverse();
  res.json(sortedUsers);
});

// Admin Panel: Update status
app.patch('/admin/users/:email/status', (req, res) => {
  const user = users.find(u => u.email === req.params.email);
  if (user) {
    user.status = req.body.status;
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false });
  }
});

// Admin Panel: Delete a submission
app.delete('/admin/users/:email', (req, res) => {
  users = users.filter(u => u.email !== req.params.email);
  res.json({ success: true });
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));