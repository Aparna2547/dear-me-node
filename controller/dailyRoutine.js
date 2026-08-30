import DailyRoutine from '../model/dailyRoutine.js';

const createDailyRoutine = async (req, res) => {
  try {
    const { title, description, routines } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const dailyRoutine = await DailyRoutine.create({
      user: req.user.id,
      title,
      description,
      routines: routines || [],
    });

    res.status(201).json(dailyRoutine);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const getDailyRoutines = async (req, res) => {
  try {
    const dailyRoutines = await DailyRoutine.find({ user: req.user.id })
      .populate('routines')
      .sort({ createdAt: -1 });
    res.json(dailyRoutines);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const updateDailyRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, routines } = req.body;

    const dailyRoutine = await DailyRoutine.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { $set: { title, description, routines } },
      { new: true, runValidators: true }
    ).populate('routines');

    if (!dailyRoutine) return res.status(404).json({ message: 'Daily routine not found' });
    res.json(dailyRoutine);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const deleteDailyRoutine = async (req, res) => {
  try {
    const { id } = req.params;
    const dailyRoutine = await DailyRoutine.findOneAndDelete({ _id: id, user: req.user.id });

    if (!dailyRoutine) return res.status(404).json({ message: 'Daily routine not found' });
    res.json({ message: 'Daily routine deleted' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

export { createDailyRoutine, getDailyRoutines, updateDailyRoutine, deleteDailyRoutine };