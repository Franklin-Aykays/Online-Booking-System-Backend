const Service = require('../models/Service');

exports.createService = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const provider = req.user.userId;
    const service = new Service({ name, description, price, provider });
    await service.save();
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProviderServices = async (req, res) => {
  try {
    const services = await Service.find({ provider: req.user.userId });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
