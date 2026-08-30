import MoneyRecord from '../model/moneyRecord.js';

const createRecord = async (req, res) => {
  try {
    const { type, date, amount, category, description } = req.body;

    if (!type || !date || amount === undefined || !category ) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const record = await MoneyRecord.create({
      user: req.user.id,
      type,
      date,
      amount,
      category,
      description,
    });

    res.status(201).json(record);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const getRecords = async (req, res) => {
  try {
    const records = await MoneyRecord.find({ user: req.user.id }).sort({ date: -1 });
    res.json(records);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, date, amount, category, description } = req.body;

    const updateFields = {};
    if (type !== undefined) updateFields.type = type;
    if (date !== undefined) updateFields.date = date;
    if (amount !== undefined) updateFields.amount = amount;
    if (category !== undefined) updateFields.category = category;
    if (description !== undefined) updateFields.description = description;

    const record = await MoneyRecord.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await MoneyRecord.findOneAndDelete({ _id: id, user: req.user.id });

    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Record deleted' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

export { createRecord, getRecords, updateRecord, deleteRecord };