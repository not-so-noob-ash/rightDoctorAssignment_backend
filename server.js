const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const Person = require('./Person');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const MONGO_URL = 'mongodb://localhost:27017/personDB';
mongoose
  .connect(MONGO_URL)
  .then(() => console.log('Connected to MongoDB:', MONGO_URL))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// GET all persons
app.get('/person', async (req, res) => {
  try {
    const people = await Person.find();
    res.json(people);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create a person
app.post('/person', async (req, res) => {
  try {
    const person = new Person(req.body);
    const created = await person.save();
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update a person by id
app.put('/person/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid id' });
    }

    const updated = await Person.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Person not found' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a person by id
app.delete('/person/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid id' });
    }

    const deleted = await Person.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Person not found' });
    }

    res.json({ message: 'Person deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
