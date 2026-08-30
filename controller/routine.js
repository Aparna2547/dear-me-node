import Routine from "../model/Routine.js";
const createRoutine = async (req, res) => {
  try {
    const { title, description, time } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const routine = await Routine.create({
      user: req.user.id,
      title,
      description,
      time,
    });

    res.status(201).json(routine);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const getRoutines = async (req, res) => {
  try {
    const routines = await Routine.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(routines);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};
const updateRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, time, completed } = req.body;

    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (time !== undefined) updateFields.time = time;
    if (completed !== undefined) updateFields.completed = completed;

    const routine = await Routine.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!routine) return res.status(404).json({ message: 'Routine not found' });
    res.json(routine);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const deleteRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const routine = await Routine.findOneAndDelete({ _id: id, user: req.user.id });

    if (!routine) return res.status(404).json({ message: 'Routine not found' });
    res.json({ message: 'Routine deleted' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

export { createRoutine, getRoutines, updateRoutine, deleteRoutine };